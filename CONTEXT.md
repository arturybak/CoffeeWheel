# CoffeeWheel

A tasting practice app for home baristas: navigate the SCAA flavor wheel and save tastings.

## Language

**Tasting**:
One saved cup record: one or more flavor notes (each a TastingPath) captured at a moment in time. Once saved it is fixed; it may be removed from the Journal but not edited in place.
_Avoid_: SavedSession, practice session, session, entry

**Cup**:
The unsaved cup in progress — a working set of TastingPaths the barista is collecting before committing as a Tasting. At most one Cup exists; it persists on device until committed or explicitly discarded. UI copy: “This cup.”
_Avoid_: Draft, open tasting, in-progress tasting, session, cart

**Coffee**:
A named bag or lot the barista associates with tastings — enough identity to group cups over time, not an inventory or stash tracker. Identity stays the same when brew method changes.
_Avoid_: beans, bag, roast, lot (as product terms); brew setup; pantry, stash, inventory

**RoasterNotes**:
Optional declared tasting notes for a Coffee — from the bag or relayed by cafe staff — entered by the barista as TastingPaths (often after tasting) for later comparison. Not ground truth, not a score; absence is normal.
_Avoid_: BagNotes, Label, official notes, expected notes, answer key, roaster profile, cafe notes (as a separate concept)

**Journal**:
The barista's collection of saved tastings — browsable as a whole or focused on one Coffee over time. Specificity over time is observed there, not scored.
_Avoid_: history, log, session list, progress, skill score

**TastingPath**:
The ordered sequence of flavor nodes from root to the chosen note — any depth, not necessarily a leaf — with labels and a summary string.
_Avoid_: route, trail, breadcrumb (breadcrumb is UI chrome only)

**Explainer**:
Short reference copy for the flavor node currently selected on the wheel — what that note often tastes like in coffee. Available while tasting; may be missing for many nodes.
_Avoid_: tip, lesson, definition, encyclopedia entry, study mode
