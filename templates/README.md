# Starter designs

Each file here is a Layer Card design file (the same format as **⤓ Export design** in the editor). The
editor's **✨ Starter designs** gallery reads `index.json` through jsDelivr, so a design added here appears
for everyone without a card update (jsDelivr can take up to 12 hours to pick up changes).

To add one:

1. Build the card, then in the editor's Card tab choose **⤓ Export design**.
2. Give it an `id`, a `description`, and labels for its `slots` (the entities people pick on import).
   Mark slots that can be left out with `"optional": true`: layers that use them are left out too.
3. For pictures people should supply themselves (a photo of their room), use an asset with a `prompt`
   instead of `data`, e.g. `"room": { "prompt": "Photo of the room" }`, and `lc-asset:room` in the config.
4. Add the file name to `index.json` and open a pull request.
