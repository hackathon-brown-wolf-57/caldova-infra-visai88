# Lekdijk Lock: gate control requirements

| Document | LG-SRS (fictional training sample) |
| --- | --- |
| Version | 1.3 |
| Scope | Function block `FB_LockGate`, which controls the upper and lower gates of the Lekdijk Lock chamber |
| Units | Water levels in metres relative to NAP (Normaal Amsterdams Peil) |

The chamber sits between the canal (upstream, behind the **upper gate**) and the river (downstream, behind the **lower gate**). Vessels enter the chamber through one gate, the level in the chamber is equalised, and they leave through the other gate.

| Constant | Value |
| --- | --- |
| `MAX_LEVEL_DIFF` | 0.05 m |
| `MOVE_TIMEOUT` | 120 s |

## REQ-LG-001: Gates never open together

**Statement:** The upper and lower gates shall never be open at the same time. A gate shall only start opening when the opposite gate is confirmed closed by its closed end switch, and its open drive shall only be energised while the opposite gate is confirmed closed.

**Rationale:** With both gates open, the full level difference between canal and river flows through the chamber. This can sweep vessels into the gates and flood the downstream side.

**Verification:** FAT test. With the lower gate not closed, give an open command for the upper gate and confirm that it does not move. Repeat for the lower gate.

## REQ-LG-002: Level equalisation before opening

**Statement:** A gate shall only start opening when the difference in water level across that gate is at most `MAX_LEVEL_DIFF`. For the upper gate this is the difference between the canal and chamber levels; for the lower gate it is the difference between the chamber and river levels.

**Rationale:** Opening a gate against a level difference puts large forces on the gate and its drives, and causes dangerous currents in the chamber.

**Verification:** FAT test, for each gate. Set a level difference of 0.10 m across the gate, give an open command, and confirm that the gate does not move. Set a difference of 0.03 m and confirm that it opens.

## REQ-LG-003: Emergency stop

**Statement:** When an emergency stop is active, all gate drives shall stop immediately and the controller shall enter the `ESTOP` state. It shall leave `ESTOP` only when the emergency stop has been released **and** a reset is given.

**Rationale:** An emergency stop must always win, and releasing it must never restart a movement by itself.

**Verification:** FAT test. Press the emergency stop during a gate movement: every drive stops and the state is `ESTOP`. Release the emergency stop without a reset: the state stays `ESTOP`. Give a reset: the state becomes `IDLE` and nothing moves.

## REQ-LG-004: Movement timeout

**Statement:** If a gate movement does not reach its end position within `MOVE_TIMEOUT`, the movement shall stop, the controller shall enter the `FAULT` state, and a **GateTimeout** alarm shall be raised and latched.

**Rationale:** A gate that doesn't reach its end position may be blocked, or an end switch may have failed. Driving on can damage the gate or its drive.

**Verification:** FAT test. Simulate a gate that never reaches its end switch. Confirm that the drive stops after 120 s, the state is `FAULT`, and the GateTimeout bit is set.

## REQ-LG-005: Obstruction detection

**Statement:** While a gate is closing, a detected obstruction in the gate area shall stop the closing movement immediately, put the controller in the `FAULT` state, and raise an **Obstruction** alarm. A closing movement shall not start while an obstruction is detected.

**Rationale:** Vessels, debris, or people in the gate area can be crushed by a closing gate.

**Verification:** FAT test. Activate the obstruction sensor while a gate is closing: the movement stops, the state is `FAULT`, and the Obstruction bit is set. With the obstruction still active, reset and give a close command: nothing moves.

## REQ-LG-006: Local and remote control

**Statement:** In local mode, the controller shall ignore movement commands from SCADA and accept movement commands only from the local control panel. In remote mode, it shall accept movement commands only from SCADA. All interlocks apply in both modes.

**Rationale:** An operator at the lock must never be surprised by a gate that is moved remotely, and an unattended panel must not override the remote control room.

**Verification:** FAT test. In local mode, give each SCADA movement command and confirm that nothing moves; give the same commands from the local panel and confirm that they work. Repeat in remote mode the other way round. Confirm that REQ-LG-001 and REQ-LG-002 still block commands in both modes.

## REQ-LG-007: Alarm latching and acknowledgement

**Statement:** Alarms shall latch in the alarm word until they are acknowledged. Acknowledging shall clear only the alarms whose cause is no longer present; alarms whose cause is still present shall stay set.

**Rationale:** Operators must see every alarm that occurred, even a short one, and must not be able to hide an alarm that is still active.

**Verification:** FAT test. Trigger and remove an alarm cause: the bit stays set until acknowledged. Acknowledge while another cause is still active: only the bit of the removed cause clears.

## REQ-LG-008: End-switch plausibility

**Statement:** If the opened and closed end switches of the same gate are active at the same time, the controller shall raise a **SensorFault** alarm, enter the `FAULT` state, and drive nothing until the fault has cleared and a reset is given.

**Rationale:** A gate cannot be both open and closed. The position feedback can't be trusted, so every interlock that depends on it is invalid.

**Verification:** FAT test. Activate both end switches of one gate: the state is `FAULT`, the SensorFault bit is set, and no drive is energised. Reset while the fault is present: the state stays `FAULT`. Clear the fault and reset: the state becomes `IDLE`.

## REQ-LG-009: SCADA interface

**Statement:** The controller shall expose its current state (`eState`, with the values of `E_LockState`) and the latched alarm word (`wAlarms`) to SCADA. The alarm word uses these bits:

| Bit | Mask | Alarm |
| --- | --- | --- |
| 0 | `16#0001` | GateTimeout |
| 1 | `16#0002` | SensorFault |
| 2 | `16#0004` | EmergencyStop |
| 3 | `16#0008` | Obstruction |

**Rationale:** The remote control room monitors the lock through SCADA and needs an unambiguous state and alarm picture.

**Verification:** FAT test. Drive the controller through each state and alarm and confirm the values SCADA reads.

## REQ-LG-010: Edge-triggered commands

**Statement:** Movement, reset, and acknowledge commands shall act only on their rising edge. A command that is already active when the controller starts shall be ignored until it has been released and given again.

**Rationale:** A stuck button or a SCADA command that stays set must not move a gate unexpectedly, especially after a power failure or a PLC restart.

**Verification:** FAT test. Hold an open command and restart the controller: nothing moves. Release the command and give it again: the gate opens. Hold the command after the movement has finished: nothing else happens.
