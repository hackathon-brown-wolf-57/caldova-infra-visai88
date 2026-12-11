# Trace lock-gate requirements to code and tests
<!-- labels: workshop:industrial -->

The `industrial/lock-gate/` folder holds the Structured Text (IEC 61131-3) control logic for the Lekdijk Lock gates and the requirements it must meet. Before the next Factory Acceptance Test (FAT), the client wants evidence that every requirement is implemented and tested. We are not sure that is true.

## Acceptance criteria

- [ ] A traceability matrix in `industrial/lock-gate/TRACEABILITY.md` maps every requirement in `REQUIREMENTS.md` (REQ-LG-001 to REQ-LG-010) to the code that implements it, and marks each one as implemented, partial, or missing.
- [ ] Every requirement that is partial or missing is described with a short explanation and the risk it creates.
- [ ] A FAT test specification in `industrial/lock-gate/FAT-TEST-SPEC.md` has at least one test case per requirement, with preconditions, steps, and expected results.
- [ ] Gaps are fixed in `FB_LockGate.st` after a reviewed plan, without changing behaviour that already meets its requirement.
- [ ] The matrix is updated to show every requirement as implemented, with a link to its FAT test case.
