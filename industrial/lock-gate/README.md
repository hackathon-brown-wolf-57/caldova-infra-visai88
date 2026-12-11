# Lekdijk Lock gate control (industrial track)

This folder contains the gate control logic for the Lekdijk Lock, one of the assets in Caldova Infra, and the requirements that logic must meet. It's the material for the **industrial level** of the workshop challenge round and for the **Trace lock-gate requirements to code and tests** issue.

> [!WARNING]
> This is a fictional training sample. It is not complete, not reviewed, and not safety-certified, and it must never be used to control a real installation.

## Files

| File | Contents |
| --- | --- |
| [`REQUIREMENTS.md`](REQUIREMENTS.md) | Requirements REQ-LG-001 to REQ-LG-010, each with a statement, rationale, and verification method |
| [`FB_LockGate.st`](FB_LockGate.st) | The gate controller: a function block in IEC 61131-3 Structured Text |
| [`E_LockState.st`](E_LockState.st) | The controller states, also used by SCADA |

The `.st` files are plain-text exports in the CODESYS / TwinCAT 3 style, so you can read, review, and change them in any editor. There is no PLC runtime in the codespace; nothing here is compiled or run by `npm` scripts or CI.

## How the lock works

```text
  canal (upstream)        lock chamber         river (downstream)
  ~~~~~~~~~~~~~~~~ ||  ~~~~~~~~~~~~~~~~~~  || ~~~~~~~~~~~~~~~~~~
                upper gate             lower gate
```

A vessel enters through one gate. Both gates are closed, the chamber level is equalised with the other side, and the vessel leaves through the other gate. The controller receives commands from SCADA (remote mode) or from the local control panel (local mode), reads end switches, an obstruction sensor and three water levels, and drives the gates.

| State | Value | Meaning |
| --- | --- | --- |
| `IDLE` | 0 | No movement; waiting for a command |
| `OPENING_UPPER` | 1 | Upper gate opening |
| `UPPER_OPEN` | 2 | Upper gate open |
| `OPENING_LOWER` | 3 | Lower gate opening |
| `LOWER_OPEN` | 4 | Lower gate open |
| `CLOSING` | 5 | Closing every gate that is not yet closed |
| `FAULT` | 8 | Drives off until the cause is cleared and reset is given |
| `ESTOP` | 9 | Emergency stop; drives off until released and reset |

## Working on this code with Copilot

The repository's Copilot instructions cover the web application only. Writing instructions for Structured Text, for example in `.github/instructions/plc-structured-text.instructions.md` with `applyTo: 'industrial/**/*.st'`, is part of the exercise.

Treat Copilot's output here the way you would treat a new colleague's: ask it to explain and cite the code, check its claims against the requirements, and have a qualified engineer review every change before it goes anywhere near a FAT.
