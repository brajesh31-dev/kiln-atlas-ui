# Accessibility checks

The original canvas artwork is decorative. Each control provides a native range with a visible name, output and focus styling. Change the value with Arrow keys; use Home and End to exercise the documented bounds. Check the same outcome when using touch, mouse and the OS reduced-motion preference.

| Check | Expected evidence |
| --- | --- |
| Draft Gate | Changing the range reports the percentage aperture in both its readout and accessible value text. |
| Biscuit Shelf | First and last positions read 1/5 and 5/5; event payloads use 0 and 4, respectively. |
| Throwing Wheel, Slip Mixer, Glaze Reveal, Cooling Rack | Numeric choice remains readable without the artwork moving, including when the range is changed rapidly. |

At narrow widths, keep the labelled range visible and allow page scrolling around it. With forced colors and enlarged text, check focus and readout in the actual host application. Review with the intended assistive technology; these checks do not certify conformance. None of the controls provides equipment or safety readings.
