# Calculator assumptions

## Linear interpolation
Given two known points `(x1, y1)` and `(x2, y2)`, calculate `y` at `x`:
`y = y1 + (x - x1) * (y2 - y1) / (x2 - x1)`.
Reject equal x coordinates.

## Concrete volume estimator
- Rectangular slab: `length × width × thickness`
- Rectangular beam: `length × width × depth`
- Rectangular column: `height × width × depth`
Inputs are metres; output is cubic metres. Waste percentage is an optional allowance and is not a design factor.

## Simply supported beam under full-span UDL
Inputs: span `L` (m), load intensity `w` (kN/m), elastic modulus `E` (GPa), second moment of area `I` (cm⁴).
- Support reaction each: `wL/2` (kN)
- Maximum bending moment: `wL²/8` (kN·m)
- Maximum elastic deflection: `5wL⁴/(384EI)` (m), with consistent SI conversion.
This is a basic elastic beam equation, not a complete structural design/check. It assumes a prismatic, simply supported beam, constant EI, small deflection, and a uniformly distributed load over the full span.
