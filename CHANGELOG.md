# Changelog

All notable changes to Layer Card. Versions follow [semantic versioning](https://semver.org/).

## 1.2.2

- Pinch to zoom in the workspace is smooth: the spot between your fingers stays under them. Zooming used a slightly different placement than drawing, so once the canvas grew taller than the screen it jumped about.
- iPhone Safari no longer zooms the whole page at the same time as the canvas.

## 1.2.1

Phone editor fixes.

- The top bar sits about 1 cm below the top of the screen (more if the notch needs it), so Done, undo and the menu are no longer under the iPhone's clock and status bar. Uses the height the browser really shows, so the bottom bar isn't hidden either.
- Menus over the canvas work again: after a long press opened the layer menu, the next tap on it was being swallowed.

## 1.2.0

A new phone editor, rebuilt from scratch. The desktop workspace is unchanged.

- The canvas fills the width of the screen and stays in view. Nothing floats over it.
- Slim top bar: ⋯ menu, undo, redo, the selected layer's name, ▶ preview, Done.
- Bottom tabs with nothing selected: Layers, Add, Card, Scenes. Layers, Add and All settings open as full-screen pages with a ‹ Canvas back button.
- Tap a layer and the bottom bar shows its quick controls: Move, Size, Style, Entity and Tap chips with a short strip each (nudge pad, width/height steppers, rotation, colour swatches, corners, opacity, entity picker, tap action), plus Copy, Forward, Back, Lock, Delete and Done.
- Drag anywhere on the canvas to move the selected layer, at half speed for precision, even over a background layer. Tap another layer to pick it; tap the pasteboard to deselect.
- Small layers zoom in when picked. Bigger touch targets on handles.
- Fix: dragging a layer while editing a Magic Move scene now saves the position to that scene, not the base design.

## 1.1.0

- **File › New**: starts the card again from a pop-up with options, like Photoshop's New Document. Pick a screen by kind of device (phone, tablet, wall panel and TV, computer, dashboard card sizes) or type a size, turn it portrait or landscape, choose how it fills the dashboard, its movement (static, scroll down, swipe across or map, with pages, snapping and page dots), a background (theme, transparent, dark, white, five gradients or any colour), the editing grid, and what to start with: blank, a starter design, ✨ Describe it, a Photoshop or Figma file, a picture or pasted YAML. Undo brings the old card back.

## 1.0.0

Layer Card 1.0: the editor on a phone, building from a sentence or from Photoshop and Figma, and scenes that move.

**Edit on a phone**
- On a phone-size screen the workspace becomes a full-screen canvas with tabs along the bottom: **Move**, **Layers**, **Add**, **Settings** and **View**. Layers and settings slide up as a sheet (drag its bar up for the whole screen, down to close); ☰ opens every menu.
- A floating bar for the selected layer: settings, nudge pad, duplicate, bring forward, delete, deselect. The **nudge pad** moves it 1 or 10 px at a time.
- Pinch with two fingers to zoom and pan; drag the empty background with one finger to pan; tap it to deselect.
- Hold a layer for its menu, shown as a sheet at the bottom. A finger has to move a few pixels before a layer moves, so taps and holds don't nudge it.
- Bigger handles to grab on every touch screen, tablets included.

**Describe it: AI builder**
- File › **Describe it (AI builder)**, also in Starter designs: say what the card should look like and Home Assistant's AI Task designs it with your real entities, in the canvas's size. Pick a room to use only its entities, replace the card or add the design on top in a folder.
- What comes back is checked: only settings Layer Card knows, positions on the canvas, and only entities that exist; anything else is left out with a note. Undo puts the card back.

**Photoshop and Figma import**
- File › **Photoshop or Figma (PSD, SVG)**: every layer of the file becomes a layer in the same place. Photoshop groups become folders, hidden layers stay hidden, opacity and blend modes carry over, and text layers stay editable text in their font, size, colour and alignment.
- From Figma, Sketch, Illustrator or Inkscape: export an SVG; each top-level shape or group becomes a picture, and text that wasn't outlined becomes text.
- Optionally make the canvas the file's size; otherwise the file is fitted in the middle. Pictures are uploaded to Home Assistant.

**Magic Move: scenes**
- View › **Scenes (Magic Move)**: add scenes (day and night, movie mode, someone arriving) and move, resize, recolour, fade or hide layers in each. Click between scenes in the editor to watch the move.
- On the dashboard a scene shows while its conditions pass, or when a tap picks it (**In this card › Switch scene**: a scene, back to the base, or the next one round). Every layer glides to its place; layers the scene hides fade out, those it shows fade in.
- Set the time, the feel (smooth, spring, snappy…) and how far apart layers start, for a cascade.

## 0.50.3

- Dark editor panel: Home Assistant's picker fields (entity, device, icon) and its newer inputs now get a dark background too, so their text is readable whatever theme Home Assistant uses.

## 0.50.2

- Typing on the canvas: **＋ Value** and **Font** open as their own window in the middle of the screen, so they can't end up off screen. Esc closes that window first.
- Home Assistant's own entity picker (search by name, area and device) in the **Insert a value** window and in shared spaces' "When an entity is…" rows, the last two places that had a plain text box.
- Readable everywhere: drop-down lists in the editor and on the card (Choice controls) use the theme's card colours, so light text no longer lands on a white list. Home Assistant's own pickers and menus in the dark editor panel get dark surfaces to match their light text, whatever theme Home Assistant uses.
- Map style and horizontal pages: the card works out its size one frame later when the dashboard resizes, which stops a browser "ResizeObserver loop" warning.

## 0.50.1

- **Type straight on the canvas**: double-click a text layer and the text itself becomes editable, in its own font, size, colour and alignment, at the canvas zoom and rotation, with the formatting bar floating above it (bold, italic, underline, font, size, colour, alignment, ＋ Value). Esc or a click outside finishes. A new text layer starts this way with its text selected, so you just type.

## 0.50.0

A big editor overhaul, halfway to 1.0: faster to build a good-looking dashboard, and roomier to work in.

**A new workspace layout**
- A classic menu bar on the left: **File** (starter designs, import a design file, paste YAML, import a picture, export, save as my design, copy card YAML), **Edit** (undo, copy, paste, duplicate, select all, repeat for each entity, swap entities), **View** (this card's view settings, grid, rulers, navigator, conditions, fit, 100%, preview), **Config** (your preferences) and **Help** (shortcuts, guide, canvas tips).
- A status bar along the bottom: the **performance** of the card on the left (click it for the heaviest layers and how to lighten them), the card size, layer count and hints in the middle, zoom and ▶ Preview on the right.
- A **Navigator** above the layers, like Photoshop's: a thumbnail of the card with a red box for the part on screen. Drag the box to move around, use the slider to zoom. It folds away.
- The side panel breathes: the layers list has a fixed, resizable area (drag the bar under it), every row has a ⋮⋮ grab handle, double-click a name to rename it, and the add, duplicate, folder and delete buttons sit in the Layers header. A layer's settings are in tabs: its content (Text, Control, Picture…), **Layer**, **Effects**, **Actions** and **When**. With nothing selected, a short card summary shows instead.

**View and Config**
- **View settings** for this card: size and devices, background, **movement** and **performance**.
- **Movement**: pick one of four. **Static**; **Vertical scroll** (pages down, settle on whole pages, page dots); **Horizontal scroll** (pages side by side, swipe with snap, page dots, rows of pages); **Map style** (pinch, drag and zoom the card like a map: floor plans, big rooms; smallest and biggest zoom, start fitted or in the middle, double-tap to zoom or reset, spring back after a while, a mini map, ＋ － ⤢ buttons). Taps on controls still work, and pinned layers stay put on screen in every mode.
- **Config** (your own, for every card, kept with your Home Assistant user): editing (grid, rulers, units), **new layer look** (font, text colour, accent, background, corner radius, soft shadow that new text, controls, shapes and cards start with), **text styles** (Title, Heading, Body, Caption and your own) and saved styles and favourite fonts.

**Faster building**
- **Several layers selected**: changes in the settings panel go to all of them (names, places and entities stay their own). ⧉ Duplicate and Ctrl+D copy all of them. **Line up** in a row or column with an exact gap.
- **Repeat for each entity**: make one slider, button or card, then copy it for every light in a room (or the entities you pick), laid out in a row, column or grid.
- New layers don't land on top of each other, and copies are nudged down and right.
- A searchable **＋ Add** menu in groups, with your recently added kinds first.
- **Entity pickers fit the control**: a toggle lists things that switch on and off, a slider or knob things with a level, and so on. An optional **Device** picker above narrows the list to one device's entities.
- New controls guess an entity from the card's room first.
- Ctrl+A selects every layer.

**Reuse**
- **Paste YAML**: add any card's YAML as a layer, or **Deconstruct** a grid, stack or whole view (sections or masonry) into one layer per card, keeping the layout, in a new folder.
- **Save as my design**: keep the card (or the selected layers) as your own design. My designs show at the top of the starter gallery, for any card.
- **Swap entities**: point the card (or the selection) at another room in one go, or make a copy for that room. Starter designs can be filled in for a room too.
- **Import a picture** puts it on the canvas at a sensible size.

**Text**
- The Text tab has **style chips** (one click for Title, Heading, Body, Caption or your own; ＋ Save makes one), a typography grid (font with Google Fonts and favourites, weight, size, line height, letter spacing, capitals), alignment across and up and down, **shrink to fit** and padding.
- **Double-click a text layer** on the canvas to type in place, with the formatting toolbar above it.
- **Card font**: a card layer can use its own font and text size (Layer tab), passed to the card inside.

## 0.20.42

- Popups, tabs and pages without helpers: a tap action (or a button control) can now work **in this card**, showing, hiding or toggling layers and folders, scrolling to a page of a scrolling design, and putting things back after some seconds. Pick **In this card** in Tap actions.
- Richer values in text: how long ago (`| ago`), clocks and dates (`{{ now | time }}`, `| date`, `| datetime`), numbers in your language (`| number`), maths (`multiply`, `divide`, `add`, `subtract`, `abs`), other words for states (`| map`) and `| replace`. `last_changed` and `last_updated` can be shown. The text editor's value blocks have a **Show as** menu for these.
- Any Home Assistant template now works in text: expressions the card can't work out itself, and text with `{% %}` blocks, are rendered by Home Assistant and kept up to date.

## 0.20.41

- The editor uses Home Assistant's own pickers where it can: entity pickers (search by name, area and device, with icons) for controls, camera videos, light-on photos, pictures from entities, values from entities, tap actions and starter-design entities; the attribute picker for values from entities; the icon picker for controls (the emoji and icon grid is still there under "Emoji or icon grid"); and Home Assistant's action editor for tap, hold and double tap actions and buttons, with its view, action, target and data pickers. If Home Assistant hasn't loaded its pickers yet, the editor's own fields show instead.
- Keyboard and screen readers: sliders, knobs and steppers take the arrow keys (Page Up and Down move a tenth, Home and End go to the ends), toggles switch with Space or Enter, and choices, buttons and gauges are announced with their names and values. Layers with tap actions can be reached with Tab and pressed with Enter or Space. Focus shows a ring.
- Loop animations and long transitions stop when the device is set to reduce motion.
- Browser tests of the card and editor now run on every change.

## 0.20.40

- Scrolling pages: "＋ Add page" under the canvas makes the layout one screen taller ("－ Remove page" takes the last one off). Each device layout has its own page count, so a phone can scroll while the iPad stays one screen. Dashed lines mark each page. Layers stay where they are when pages are added.
- 📌 Pin to screen: a pinned layer stays put on screen while the rest of the page scrolls (inside the card), like a music bar or a header.
- ▶ Preview in the editor's top bar: try the layout in a device-sized window. Scroll, tap and use controls like on the device, with pinned layers working. Esc closes it.

## 0.20.39

- Video layers: a go2rtc stream name (like `driveway`) or rtsp link plays through the WebRTC Camera card (HACS, AlexxIT) straight into the page, not a frame. Pick how it connects: WebRTC, MSE, HLS or MJPEG (`mode`). Fit works, and the browser's own video controls stay hidden.
- Faster pages with several cameras: camera and WebRTC layers stop streaming 5 seconds after they're hidden (a visibility condition, scrolled off screen, or the browser tab in the background) and reconnect when they show. Layers hidden from the start never connect. "Keep streaming while hidden" (`keep_streaming: true`) keeps one running for instant switching.

## 0.20.38

- Controls: an "Icon only" checkbox. A button drops its words. Sliders, knobs, toggles, steppers and gauges show the icon in place of the value: on the handle, in the middle of a knob or gauge, or inside the bar. Every control except Choice can now have an icon.

## 0.20.37

- Dominant colour fill always reads the layer it's on. It finds the biggest picture the layer actually shows, including inside cards such as the media control card, and checks again every couple of seconds so it follows the song.
- Album art from other sites (Spotify and the like) can't be read by the browser, so the card reads Home Assistant's own copy (entity_picture_local) instead.
- The "Take the colour from" box is gone.

## 0.20.36

- New effect: Dominant colour fill. It fills the layer with the strongest colour of a picture, favouring vivid colours over greys, black and white, like music players tinted by the album cover. It reads the layer's own picture, background picture or entity picture (album art), or another entity or picture address you name, and follows the picture as it changes. Opacity and blend modes work as with a colour overlay.

## 0.20.35

- With an entity chosen, "Run an action or script" lists that entity's own actions first (a light: turn on, turn off, toggle…). Picking one runs it on that entity.

## 0.20.34

- "Run an action or script" (button controls and layer tap actions) now has a list of every action Home Assistant offers, your scripts first, plus a box to type one. Pick which entities it runs on, and see the data each action takes.

## 0.20.33

- YouTube that sits frozen on its first frame (iPad): the card now checks that the video's time actually moves, not just that the player says it's playing. When it's stuck, it retries muted, then lifts the video above the layers covering it with "Tap the video to start it", so one tap reaches the player. Once it plays, the video drops back behind the other layers.

## 0.20.32

- YouTube on iPad and iPhone: the card keeps calling the player until it has loaded (tablets can be slow), checks the video really started, retries muted when Safari refuses to start a video with sound, and if it still won't start (Low Power Mode, the app's web view) shows "Tap the video to start it" and lets that tap through to the player.
- When YouTube refuses a video (owner blocks embedding, error 153 and so on) the layer says so instead of staying black.

## 0.20.31

- On the dashboard nothing shows past the card's frame any more: layers, swaying folders, glows and shadows are cut off at the edge, including in "Fit the screen" mode where the frame sits inside a bigger card. The editing workspace still shows the pasteboard.
- New card option "Show layers past the edge on the dashboard" (`show_outside: true`) for the old behaviour.

## 0.20.30

- Folders can be animated: everything inside moves as one piece (a swaying cockpit carries its controls with it). The Motion section now shows in folder settings, and the folder turns, pulses or swings around the middle of what it holds.

## 0.20.29

- Animations can be tuned: loop length, sideways and up/down distance (float, bounce, shake), size at the peak (pulse), swing angle (wobble, ring), faintest opacity (breathe, blink), and glow brightness, size and colour.
- Every animation also gets a movement feel (steady, smooth, springy, ticking and more), direction (forwards, backwards, back and forth), start delay and repeat count.
- New "Custom move" animation: set your own distance, size, tilt and fade.
- Reset to default button in the Motion section.

## 0.20.28

- YouTube videos no longer restart when you edit: the player isn't reloaded by redraws, play and pause go to the player directly, and if it does have to reload (a changed setting) it carries on from the same spot.

## 0.20.27

- Videos (layers, layer backgrounds and the card background) carry on from where they were when the card is redrawn, so changes in the editor no longer restart them.

## 0.20.26

- Layers under other layers are easy to grab:
  - The selected layer can always be dragged, even where other layers cover it, so pick it in the list and move it on the canvas.
  - **Alt+click** on the canvas picks the next layer down under the pointer (keep clicking to go round).
  - **Right-click** lists every layer under the pointer, so you can pick one.
  - Locked layers let clicks pass through to the layers under them.

## 0.20.25

- Buttons get a graphical icon picker: a searchable grid of every Material Design icon (search "lamp", "fan", "door"…) and a tab of emoji, instead of typing a name.

## 0.20.24

- New controls in **+ Add**:
  - **Button:** toggles, runs a scene or script, presses a button entity, or does any action, with its own text and icon.
  - **Stepper:** − value +.
  - **Choice:** pick one of an entity's options, like modes, presets or sources.
  - **Gauge:** shows a sensor's value.
- Every control has a **Style** menu:
  - Slider: Classic, Pill, Flat, Neon or Line.
  - Knob: Arc, Ring, Dial, Segments or Neon.
  - Toggle: Switch, iOS, Square, Label, Checkbox or Neon.
  - Button: Round, Pill, Square, Glass, Neon or Flat.
  - Stepper: Pill, Buttons or Minimal.
  - Choice: Pill, Tabs, Chips or Dropdown.
  - Gauge: Bar, Ring, Speedometer or Battery.
- Wheel and steppers send one final value instead of repeating it.

## 0.20.23

- Fix: a video with no fit set showed the whole video while the editor said "Fill (crop)". Fill is now the default everywhere.
- Video settings only show where they work. Loop is for files and YouTube. Tap to play or pause and speed are for files. Sound is for files, YouTube and cameras (camera sound is new).
- Text and icon colour, automatic text colour and the readability shadow only show for card and text layers, where they do something.
- Water heaters get lowest and highest settings on controls, like thermostats.

## 0.20.22

- Every condition type Home Assistant's dashboards offer now works in visibility, overrides and play-when:
  - **Sun:** after or before sunrise or sunset, with offsets.
  - **Zone:** a person or tracker is in a zone.
  - **Template:** worked out by Home Assistant and updated live.
  - **Location:** the newer form, which picks zones by zone, area, floor or label (any zone or the active zone).

## 0.20.21

- Fix: **Device** conditions (Home Assistant's "Device" choice, such as "SpotifyPlus is playing") now work in visibility, overrides and play-when. They were treated as failing, so layers using them stayed hidden. Covers is on/off, playing, paused, open, motion and no motion, positions, numbers, modes and the rest.

## 0.20.20

- Fix: video fit (contain, cover, stretch) now works for cameras, YouTube and WebRTC pages, not only video files. Home Assistant's camera player is fitted from the inside; YouTube and stream pages are sized to cover or stretched to fill (assuming 16:9 video).

## 0.20.19

- Fix: a WebRTC / go2rtc address typed without `http://` (like `192.168.1.10:1984/stream.html?src=front`) was read as a page of Home Assistant, so Home Assistant loaded inside the layer. Such addresses now get `http://` added, and an address that would open Home Assistant itself shows a hint instead.

## 0.20.18

- The mouse wheel nudges sliders and knobs while the pointer is over them (2% a notch, or the entity's step).

## 0.20.17

- Clipping masks in the layers list, as in Photoshop: Alt+click a layer (or its ⬎ button, or right-click › Create clipping mask) to clip it to the layer below. Clipped layers are indented with ↳ and the base layer is underlined.

## 0.20.16

- Fix: sliders and knobs only move while the mouse button is held. Before, they kept following the mouse after you let go.

## 0.20.15

- **Starter designs:** a gallery of ready-made designs (room photo with status pills, music player, weather, blinds, cameras and security) with live previews using your entities. Pick one, choose your entities (suggested for you) and photos, and it fills the card or goes on top in a folder. New designs arrive from the repository's `templates/` folder without a card update.
- **Design files:** export a card to one file with its uploaded pictures and videos inside, and import it on any Home Assistant, choosing your own entities.
- **Video layers and backgrounds:** files, links, uploads to Home Assistant media, YouTube, camera entities (including RTSP cameras through Home Assistant) and WebRTC/go2rtc pages. Loop or once, sound, controls, tap to play, play only when, trim, speed, fit, poster. Green screen for videos and cameras. The card and any layer can have a video background.
- **Native controls:** slider, knob and toggle layers that change an entity directly (brightness, fan speed, cover position, volume, temperature, numbers, on/off).
- **Light-on photos:** a photo that fades in with a light's brightness, for room pictures.
- **Clipping masks:** show a layer only inside the shape, text or picture below it.
- **State animations:** glow and ring animations, and any animation can play only while conditions pass.
- **Effects:** opacity on drop shadow, inner shadow, outer and inner glow and stroke; blend modes on drop shadow, outer glow and stroke for shape, text, picture and control layers.
- Each layer section (position, transform, motion, effects, visibility, overrides) can pop out into its own window.
- Fix: removing bold, underline or strikethrough now removes it from value blocks too.

## 0.20.14

- Text editor: with nothing selected, the toolbar's bold, italic, underline, strike, font, size and colour apply to all the text.

## 0.20.13

- Gradient overlay effects use the full gradient editor: linear, radial or angle, any number of colours and stops (older from/to overlays still work).
- On-canvas gradient handles for gradient overlays (while the effect is open) and the card's background (while no layer is selected), as well as shapes and layer backgrounds.
- Angle (conic) gradients get handles too: a ring with the colours on it and a handle to turn it.
- Gradient overlays now follow the layer's real shape, so angles match the handles and CSS gradients.

## 0.20.12

- Text formatting lives in the editor's toolbar only: the separate size, weight, font, colour, across and down settings are gone (older layers keep their look). Line height stays, and letter spacing is new.
- Bold, italic, underline, strikethrough, font, size and colour now apply to value blocks in the selection too.
- Alignment applies to the whole paragraph, value blocks included.
- Value blocks are compact and show the live value, so they sit on the same line as the text around them; hover for the entity.

## 0.20.11

- Pop-out panels: **⤢** on the card settings, the layers panel or either of a layer's tabs opens it in its own window that you can drag and resize. **⤡ Pop in** puts it back. Windows follow the selected layer and remember where they were.
- The side panel can be made wider: drag its left edge.
- A card layer's **Card** tab shows Home Assistant's card editor again, right in the panel (or popped out). The big editor with a preview is still a click away.

## 0.20.10

- Text layers get a word-processor editor: bold, italic, underline, strikethrough, font, size and colour for any selected text, and alignment per line.
- Live values show as blocks in the text. **＋ Value** picks an entity, then its state or any attribute (each shown with its current value), with rounding, unit, case and a fallback. Click a block to change it.
- Font menu with popular Google Fonts, previewed in their own font, or type any Google Font name. They load from the internet.
- **</>** shows the text's source: a small, safe set of HTML tags around `{{ }}` values. Older plain text keeps working.
- Pictures can come from an entity, like album art: **◉ From entity** on every picture field. Picture and background addresses accept `{{ }}` values.

## 0.20.9

- Sliders and other controls in rotated, slanted or perspective layers (and transformed folders) now follow the new direction: drag along the slider as you see it.
- **⤒ Upload** next to every picture field (card and layer backgrounds, mask pictures, picture layers) uploads a picture from your device to Home Assistant.
- New **Picture** layer in the + Add menu, for logos, cut-outs and transparent PNGs; effects follow the picture's outline.
- New **overflow** setting for card layers: let a growing card spill out, scroll inside the layer, or clip.

## 0.20.8

- Transform whole folders: rotation, slant and perspective on a folder apply to everything inside as one piece, around the area its layers fill. Select the folder and press T (or use the folder's new Transform section) for Free Transform handles.

## 0.20.7

- Effects now follow crops and masks, as in Photoshop: a stroke, shadow or glow runs along the cropped or masked edge instead of being cut off. Folders and shared spaces are unchanged.

## 0.20.6

- Repository ready for public use: changelog, issue templates, HACS validation in CI, package metadata and a tidier README.
- Release notes now come from this changelog.

## 0.20.5

- The workspace's conditions switch also reaches Home Assistant conditional cards and per-card visibility nested inside a layer's card, at any depth (stacks included). HA's small preview follows the same switch.

## 0.20.4

- Conditions switch at the top right of the workspace canvas: on, layers follow their visibility conditions as on the dashboard; off, every layer shows for editing.

## 0.20.3

- Camera layers show a still snapshot while an editor is open, and every camera layer pauses while the card is off screen or the tab is hidden. `live_in_editor: true` keeps live video in the editor.

## 0.20.2

- Speed: the workspace re-renders at most once a second for state changes, entity lists are cached, and auto text colour no longer recomputes on every state change.

## 0.20.1

- Live preview in the card editor pop-up.
- **By entity** uses Home Assistant's own picker when it is loaded, with a close lookalike otherwise.

## 0.20.0

- Folders and shared spaces (row, column, grid or taking turns).
- Text layers with live values, and adjustment layers.
- Free Transform: skew, perspective warp and crop.
- On-canvas gradient handles and gradient colour stops.
- Tap, hold and double-tap actions on any layer.
- Device layouts: a different arrangement per screen size.
- Add cards by entity, roomy pop-ups, right-click menu and a keyboard shortcut sheet.
- Card-level picture backgrounds, background opacity and timed refresh, auto text colour, text shadow and effect blend modes.

## 0.19.0

- Quick fixes: grip-only dragging, Delete key, Alt to resize from the centre, lock scale, layer background gradients and pictures.

## 0.18.0

- Photoshop-style workspace: tools bar, zoom and pan, canvas frame with pasteboard, layers panel. Home Assistant's editor shows a clean preview and an **Edit** button.
- Shape layers: rectangle, ellipse, line, triangle, polygon, star and gradient panels.

## 0.7.0 to 0.17.0

- Scale the card as one piece with device presets, a big editing view, undo and redo.
- Settings that follow entities, corner radius, blend modes, masks, transitions and loop animations.
- Multi-select, align, distribute and groups; grid, rulers and position readout.
- Copy and paste layers, copy styles and saved styles; layer thumbnails and rotation-aware resizing.
- Examples guide, Safari fixes for SVG effects, and speed work.

## 0.2.0 to 0.6.0

- First releases: layers with position, size, rotation, opacity, backgrounds, shadows and blur; a Photoshop-style effects stack; visibility conditions and overrides; a drag-and-drop visual editor; text colour, tint and eyedropper.
