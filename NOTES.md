# Assumptions 
- Vertical Height should use the same CSS variables from `./src/styles/generated-tokens/` as Horizontal Width uses
- Completed steps always show the check icon, overriding any custom icon slot 

# Trade-offs and Decisions
- Combined Slots with already existing `steps`/`active-step` attributes so as to preserve backwards compatibility and allows more rich text to be used as opposed to something like passing an array
- Used numbered named slots (title-1, description-1) rather than a generic unnamed slot with child components
- Used `tabindex="0"` on the step <div> rather than converting to a <button> element to preserve the existing DOM structure and BEM styling while still making steps keyboard focusable
- Icon slot names follow the same {type}-{n} naming convention as title/description slots (icon-1, icon-2, etc.)

# Improvements Given More Time
- Configure vertical progress tracker to use a separate CSS variables for `max-width` and `max-height` connector wrappers. Rather than both using `--lh-progress-tracker-width`
- Test font sizes, character capacity, and total widths for the progress tracker that would allow us to write better documentation on the dimensional limitations of the component
- Add a `disabled` or non-interactive property to optionally prevent click behavior on specific steps or the entire tracker

# Approximate Time
4 hours
 
