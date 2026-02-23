# Assumptions 
- Vertical Height should use the same CSS variables from `./src/styles/generated-tokens/` as Horizontal Width uses

# Trade-offs and Decisions
- Combined Slots with already existing `steps`/`active-step` attributes so as to preserve backwards compatibility and allows more rich text to be used as opposed to something like passing an array
- Used `tabindex="0"` on the step <div> rather than converting to a <button> element to preserve the existing DOM structure and BEM styling while still making steps keyboard focusable

# Improvements Given More Time
- Configure vertical progress tracker to use a separate CSS variables for `max-width` and `max-height` connector wrappers. Rather than both using `--lh-progress-tracker-width`
- Test font sizes, character capacity, and total widths for the progress tracker that would allow us to write better documentation on the dimensional limitations of the component

# Approximate Time
