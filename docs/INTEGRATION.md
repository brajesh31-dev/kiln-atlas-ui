# Use a Kiln Atlas control in a browser interface

The six controls are decorative interfaces that use native ranges for input. No control is a physical measurement, setpoint, warning, or device connection. Use the event payload as an application-level choice, not as hardware state.

## Pick a delivery method

| Use case | Entry point | What to keep |
| --- | --- | --- |
| One control in an existing site | The control's top-level module, such as `biscuit-shelf/index.js` | Its original folder and the relative shared runtime it imports. |
| All six controls on one page | `kiln-atlas-ui.js` | The entire library layout, including shared assets; serve over HTTP. |
| Install into a bundler project | A verified umbrella or independently packaged component archive | Follow the package entry point and retain license material. |
| Explore before installing | [Live studio](https://brajesh31-dev.github.io/kiln-atlas-ui/) | The six separate demo links offer smaller demonstrations. |

Do not install or import an independent module and a copy of the umbrella solely to get two instances. Register one definition, then use its tag wherever you need an instance. See [release and install verification](RELEASE.md).

## Preserve a human-facing choice

Save this example at the repository root and serve it over HTTP. Biscuit Shelf shows positions 1–5 but emits an index of 0–4. The example maintains a named native hidden input for application form submission because the custom element is not a form-associated control. The output shows the same number as the control's readout.

```html
<form id="studio">
  <kiln-biscuit-shelf value="2"></kiln-biscuit-shelf>
  <input type="hidden" name="shelf" value="3">
  <output id="shelf-choice">Selected shelf: 3 of 5</output>
  <button type="submit">Use this shelf</button>
</form>

<script type="module">
  import './biscuit-shelf/index.js';
  const form = document.querySelector('#studio');
  const shelf = form.querySelector('kiln-biscuit-shelf');
  const display = form.querySelector('#shelf-choice');

  shelf.addEventListener('kiln:change', ({detail}) => {
    if (detail.control !== 'biscuit-shelf' || !Number.isInteger(detail.value)
        || detail.value < 0 || detail.value > 4) return;
    const position = detail.value + 1;
    form.elements.namedItem('shelf').value = String(position);
    display.textContent = `Selected shelf: ${position} of 5`;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selection = new FormData(form).get('shelf');
    display.textContent = `Submitted shelf: ${selection} of 5`;
  });
</script>
```

Mount the widget with an initial value from the host. If your app needs a programmatic reset or externally controlled values, check the component source and public API before assuming writing an attribute will update an already-connected instance. Use a fresh mount when appropriate, and restore focus deliberately. The example has no backend or persistent storage.

```mermaid
flowchart LR
    Input[Native range or keyboard] --> Choice[Zero-based choice]
    Choice --> Event[kiln:change event]
    Choice --> Art[Decorative tray settles]
    Event --> Host[Validate and convert to one-based form data]
    Host --> Submit[Submit the user-facing choice]
```

For Draft Gate, listen for `kiln:draft` instead; its payload has a single 0–100 value and no `control` key. The other five send `kiln:change`. See [component API](API.md) for the names and [accessibility](ACCESSIBILITY.md) for what to check with motion disabled.

## Verify the host page

1. Focus the control and move to the first and last positions using Home and End. Submit each choice and confirm the form output reads shelf 1 or 5, not zero or four.
2. Use reduced motion and repeat. The artwork may stop transitioning, but selection, focus, and form state must still change.
3. Test on a small screen with increased text size. Confirm the range stays usable without obstructing ordinary page scrolling.
4. Try two instances of the same component. Events from one must not write the other's state.
5. Inspect the network and contract of your own application independently; the Kiln Atlas example itself neither tracks input nor sends it to a server.
