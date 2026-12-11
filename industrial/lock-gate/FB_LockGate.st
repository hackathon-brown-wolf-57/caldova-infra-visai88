// Gate control for the Lekdijk Lock chamber.
//
// The chamber sits between the canal (upstream, behind the upper gate) and the
// river (downstream, behind the lower gate). Water levels are in metres NAP.
// Call this function block once per PLC cycle.
FUNCTION_BLOCK FB_LockGate
VAR_INPUT
    // Movement commands from SCADA, used in remote mode
    bRemoteOpenUpper : BOOL;
    bRemoteOpenLower : BOOL;
    bRemoteClose     : BOOL;
    // Movement commands from the local control panel, used in local mode
    bLocalOpenUpper  : BOOL;
    bLocalOpenLower  : BOOL;
    bLocalClose      : BOOL;
    bLocalMode       : BOOL;  // TRUE = the local control panel has control

    bEStopActive     : BOOL;  // TRUE while any emergency stop is pressed
    bReset           : BOOL;
    bAck             : BOOL;  // Acknowledge alarms

    // Field inputs
    bUpperOpened     : BOOL;  // End switch: upper gate fully open
    bUpperClosed     : BOOL;  // End switch: upper gate fully closed
    bLowerOpened     : BOOL;  // End switch: lower gate fully open
    bLowerClosed     : BOOL;  // End switch: lower gate fully closed
    bObstruction     : BOOL;  // Light curtain or safety edge in the gate area
    rLevelUpstream   : REAL;  // Canal level, m NAP
    rLevelChamber    : REAL;  // Chamber level, m NAP
    rLevelDownstream : REAL;  // River level, m NAP
END_VAR
VAR_OUTPUT
    bDriveUpperOpen  : BOOL;
    bDriveUpperClose : BOOL;
    bDriveLowerOpen  : BOOL;
    bDriveLowerClose : BOOL;
    eState           : E_LockState := E_LockState.IDLE;
    wAlarms          : WORD;  // Latched alarm word for SCADA, see ALARM_* bits
END_VAR
VAR
    rtRemoteOpenUpper : R_TRIG;
    rtRemoteOpenLower : R_TRIG;
    rtRemoteClose     : R_TRIG;
    rtLocalOpenUpper  : R_TRIG;
    rtLocalOpenLower  : R_TRIG;
    rtLocalClose      : R_TRIG;
    rtReset           : R_TRIG;
    rtAck             : R_TRIG;
    tonMove           : TON;

    bInitDone    : BOOL;
    bOpenUpper   : BOOL;
    bOpenLower   : BOOL;
    bClose       : BOOL;
    bSensorFault : BOOL;
    bGateTimeout : BOOL;
    bMoving      : BOOL;
    ePrevState   : E_LockState := E_LockState.IDLE;
    wCauses      : WORD;
END_VAR
VAR CONSTANT
    MAX_LEVEL_DIFF    : REAL := 0.05;     // m
    MOVE_TIMEOUT      : TIME := T#120S;
    ALARM_TIMEOUT     : WORD := 16#0001;  // Bit 0: GateTimeout
    ALARM_SENSOR      : WORD := 16#0002;  // Bit 1: SensorFault
    ALARM_ESTOP       : WORD := 16#0004;  // Bit 2: EmergencyStop
    ALARM_OBSTRUCTION : WORD := 16#0008;  // Bit 3: Obstruction
END_VAR

// Edge detection runs every cycle, including the first, so that commands
// already active at start-up never produce a rising edge.
rtRemoteOpenUpper(CLK := bRemoteOpenUpper);
rtRemoteOpenLower(CLK := bRemoteOpenLower);
rtRemoteClose(CLK := bRemoteClose);
rtLocalOpenUpper(CLK := bLocalOpenUpper);
rtLocalOpenLower(CLK := bLocalOpenLower);
rtLocalClose(CLK := bLocalClose);
rtReset(CLK := bReset);
rtAck(CLK := bAck);

IF NOT bInitDone THEN
    bInitDone := TRUE;
    RETURN;
END_IF

// Only the source that has control may move the gates.
IF bLocalMode THEN
    bOpenUpper := rtLocalOpenUpper.Q;
    bOpenLower := rtLocalOpenLower.Q;
    bClose     := rtLocalClose.Q;
ELSE
    bOpenUpper := rtRemoteOpenUpper.Q;
    bOpenLower := rtRemoteOpenLower.Q;
    bClose     := rtRemoteClose.Q;
END_IF

// A gate cannot be fully open and fully closed at the same time.
bSensorFault := (bUpperOpened AND bUpperClosed) OR (bLowerOpened AND bLowerClosed);

IF bEStopActive THEN
    eState := E_LockState.ESTOP;
ELSIF bSensorFault AND eState <> E_LockState.ESTOP THEN
    eState := E_LockState.FAULT;
END_IF

CASE eState OF
    E_LockState.IDLE:
        IF bOpenUpper THEN
            IF bLowerClosed AND ABS(rLevelUpstream - rLevelChamber) <= MAX_LEVEL_DIFF THEN
                eState := E_LockState.OPENING_UPPER;
            END_IF
        ELSIF bOpenLower THEN
            IF bUpperClosed THEN
                eState := E_LockState.OPENING_LOWER;
            END_IF
        ELSIF bClose THEN
            eState := E_LockState.CLOSING;
        END_IF

    E_LockState.OPENING_UPPER:
        IF bUpperOpened THEN
            eState := E_LockState.UPPER_OPEN;
        ELSIF bClose THEN
            eState := E_LockState.CLOSING;
        ELSIF tonMove.Q THEN
            bGateTimeout := TRUE;
            eState := E_LockState.FAULT;
        END_IF

    E_LockState.UPPER_OPEN:
        IF bClose THEN
            eState := E_LockState.CLOSING;
        END_IF

    E_LockState.OPENING_LOWER:
        IF bLowerOpened THEN
            eState := E_LockState.LOWER_OPEN;
        ELSIF bClose THEN
            eState := E_LockState.CLOSING;
        ELSIF tonMove.Q THEN
            bGateTimeout := TRUE;
            eState := E_LockState.FAULT;
        END_IF

    E_LockState.LOWER_OPEN:
        IF bClose THEN
            eState := E_LockState.CLOSING;
        END_IF

    E_LockState.CLOSING:
        IF bUpperClosed AND bLowerClosed THEN
            eState := E_LockState.IDLE;
        ELSIF tonMove.Q THEN
            bGateTimeout := TRUE;
            eState := E_LockState.FAULT;
        END_IF

    E_LockState.FAULT:
        IF rtReset.Q AND NOT bSensorFault THEN
            bGateTimeout := FALSE;
            eState := E_LockState.IDLE;
        END_IF

    E_LockState.ESTOP:
        IF rtReset.Q AND NOT bEStopActive THEN
            bGateTimeout := FALSE;
            eState := E_LockState.IDLE;
        END_IF
END_CASE

// Drives follow the state. An open drive also needs the opposite gate closed,
// so a gate never opens while the other one is open.
bDriveUpperOpen  := eState = E_LockState.OPENING_UPPER AND bLowerClosed;
bDriveLowerOpen  := eState = E_LockState.OPENING_LOWER AND bUpperClosed;
bDriveUpperClose := eState = E_LockState.CLOSING AND NOT bUpperClosed;
bDriveLowerClose := eState = E_LockState.CLOSING AND NOT bLowerClosed;

// The movement timer restarts whenever the state changes, so every movement
// gets the full MOVE_TIMEOUT.
bMoving := eState = E_LockState.OPENING_UPPER
        OR eState = E_LockState.OPENING_LOWER
        OR eState = E_LockState.CLOSING;
tonMove(IN := bMoving AND eState = ePrevState, PT := MOVE_TIMEOUT);
ePrevState := eState;

// Alarms latch until acknowledged. Acknowledging clears only the alarms whose
// cause has gone.
wCauses := 0;
IF bGateTimeout THEN
    wCauses := wCauses OR ALARM_TIMEOUT;
END_IF
IF bSensorFault THEN
    wCauses := wCauses OR ALARM_SENSOR;
END_IF
IF bEStopActive THEN
    wCauses := wCauses OR ALARM_ESTOP;
END_IF
wAlarms := wAlarms OR wCauses;
IF rtAck.Q THEN
    wAlarms := wCauses;
END_IF
END_FUNCTION_BLOCK
