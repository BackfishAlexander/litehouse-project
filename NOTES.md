# Assumptions 
- Vertical Height should use the same CSS variables from `./src/styles/generated-tokens/` as Horizontal Width uses

# Trade-offs and Decisions
- Combined Slots with already existing `steps`/`active-step` attributes so as to preserve backwards compatibility and allows more rich text to be used as opposed to something like passing an array

# Improvements Given More Time
- Configure vertical progress tracker to use a separate CSS variables for `max-width` and `max-height` connector wrappers. Rather than both using `--lh-progress-tracker-width`

# Approximate Time
