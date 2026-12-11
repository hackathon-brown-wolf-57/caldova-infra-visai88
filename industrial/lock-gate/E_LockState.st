// States of the Lekdijk Lock gate controller (FB_LockGate).
// The numeric values are part of the SCADA interface: do not renumber them.
{attribute 'qualified_only'}
{attribute 'strict'}
TYPE E_LockState :
(
    IDLE          := 0,  // No movement; waiting for a command
    OPENING_UPPER := 1,
    UPPER_OPEN    := 2,
    OPENING_LOWER := 3,
    LOWER_OPEN    := 4,
    CLOSING       := 5,  // Closing every gate that is not yet closed
    FAULT         := 8,  // Drives off until the cause is cleared and reset is given
    ESTOP         := 9   // Emergency stop; drives off until released and reset
) INT;
END_TYPE
