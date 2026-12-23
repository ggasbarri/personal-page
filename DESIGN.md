# Design

## Principle

A screen is a fixed budget. More words mean smaller words. The design shows that exchange and lets the reader choose the point.

## Parts

- **The text** fills one screen at every stop. `page.js` finds the largest type size that fits. Below 16px the page scrolls instead, which happens on phones and small laptops at the longer stops. Then the curve steps aside to give the text its room.
- **The curve** is that measurement: time across, type size up. It is redrawn for each screen. Do not replace it with a drawing.
- **The knob** rides the curve to the chosen stop.
- **The skip line** names what the next stop adds. Each name is a button that goes there.
- **The words travel.** On a change, each word moves from its old place and size to its new one. New words fade in.

## Look

| Element | Value |
| --- | --- |
| Ground | `#ffd83d` at 5 seconds, fading to `#fff6cf` at 2 minutes. Loud when it says little, quiet when it says a lot. |
| Ink | `#17140a` for text and the curve. There is no third color. |
| Type | Archivo, one variable file. Narrow and heavy at 5 seconds, normal at 2 minutes. |
| Shape | No cards, borders, shadows, or icons. |

## Rules

- The choice is a native radio group, so the arrow keys, labels, and screen readers work. Dragging is extra.
- Without JavaScript, and in print, the whole page shows.
- With reduced motion, the change is instant.
- Words are split into spans only while they move, then joined again, so screen readers and text selection get whole sentences.
- Nothing changes until the reader acts.
