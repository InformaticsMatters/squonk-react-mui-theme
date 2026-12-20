# Squonk design language

The vocabulary of the Squonk brand design language: how Squonk products look, and the pieces it is
designed and reviewed through.

## Language

**Design language**:
The Squonk brand's visual system: its **design tokens** and the styling of **primitives**, **app
components** and **screens** built from them.
_Avoid_: Design system (for the visual rules alone), skin

**Design token**:
A named design value, such as a corner radius, spacing step, elevation, border weight, type size or
colour, that the **design language** is built from.
_Avoid_: Variable, constant

**Primitive**:
A Material UI component as styled by this theme.
_Avoid_: Base component, MUI component (when the themed result is meant)

**App component**:
A component a Squonk product builds for itself out of **primitives**.
_Avoid_: Custom component, widget

**Screen**:
A whole page of a Squonk product as the user sees it.
_Avoid_: View, page (in design work)

**Design gallery**:
The single, self-contained place where **primitives**, **app components** and **screens** are shown
for design review.
_Avoid_: Storybook, showcase

**Story**:
One entry in the **design gallery**: a **primitive**, **app component** or **screen** in one state.
_Avoid_: Specimen, example
