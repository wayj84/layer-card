# Layer Card

[![Release](https://img.shields.io/github/v/release/wayj84/layer-card)](https://github.com/wayj84/layer-card/releases)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/docs/faq/custom_repositories)
[![CI](https://github.com/wayj84/layer-card/actions/workflows/ci.yml/badge.svg)](https://github.com/wayj84/layer-card/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A Home Assistant dashboard card that stacks other cards on top of each other as layers. Each layer has its own position, size, rotation, opacity, background, drop shadow and blur, and every setting can change with conditions.

<p align="center">
  <img src="docs/images/music-1.jpg" alt="A now-playing dashboard: album art hangs on the wall of a living-room photo, with volume and transport controls placed on the speaker and amplifier" width="49%">
  <img src="docs/images/camera.jpg" alt="A wall-tablet dashboard over a live security camera: clock, weather forecast, thermostat and toggles floating on the video" width="49%">
</p>

**Highlights**

- Any card as a layer, plus text with live values, shapes, gradients and adjustment layers.
- A Photoshop-style effects stack: shadows, glows, strokes, overlays, bevel, blur and blend modes.
- Visibility conditions and conditional overrides for every setting, and settings that follow entities.
- Folders, shared spaces, masks, Free Transform, transitions and loop animations.
- Design once at a screen size and scale as one piece, with separate layouts per device.
- A full-window visual editor with layers panel, zoom, grid, rulers, undo and redo.

> Configure it with the visual editor or YAML. See [docs/examples.md](docs/examples.md) for ready-made recipes: a wall tablet layout, a floor plan with glowing lights, a wind compass, a spinning fan, a pulsing alert and a battery bar. What changed in each version is in [CHANGELOG.md](CHANGELOG.md).

## Install with HACS

[![Open your Home Assistant instance and open this repository in HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=wayj84&repository=layer-card&category=plugin)

Or add it by hand:

1. Open HACS (the Marketplace in Home Assistant 2026.11 and later), open the ⋮ menu and choose **Custom repositories**.
2. Add `https://github.com/wayj84/layer-card` with the type **Dashboard**.
3. Find **Layer Card**, download it, and refresh the browser when asked.

## Install manually

1. Copy `dist/layer-card.js` to `/config/www/layer-card.js`.
2. In Home Assistant go to **Settings → Dashboards → ⋮ → Resources → Add resource**, enter `/local/layer-card.js?v=1` and choose **JavaScript module**. Bump `?v=` each time you replace the file.
3. Refresh the browser, then add a card with `type: custom:layer-card`.

## Visual editor

Add the card from the card picker (search for **Layer Card**). Home Assistant's card editor shows the card as it will
look on the dashboard, with the canvas outlined, and a single **Edit** button. **Edit** opens the workspace, a
Photoshop-style editor that fills the window:

![The full-window editor: a living-room photo with glass status pills placed on the fan, TV, wall light and door, a control panel on the floor, and the layers panel and settings on the right](docs/images/editor.jpg)

- **Tools bar (left):** Move (V), Hand (H) and Zoom (Z, Alt zooms out). Hold Space to pan with any tool.
- **Options bar (top):** undo and redo, zoom out and in, Fit (Ctrl+0) and 100% (Ctrl+1). Ctrl+wheel zooms around the pointer; the wheel scrolls.
- **Canvas:** the chosen screen size is outlined and labelled. Anything outside it shows dimmed on the pasteboard, and on the dashboard only what is inside the frame shows. Only the selected layer shows handles: drag to move, corners and edges resize (Shift keeps the shape), the round handle rotates (Shift snaps to 15°), Alt resizes from the centre, Ctrl turns snapping off, Delete removes the selected layers, arrow keys nudge.
- **Right side:** canvas settings, device layouts, grid and rulers, the layers panel (top first: drag to reorder or onto a folder, show/hide, lock, lock scale, thumbnails), and the selected layer's settings. Drag the panel's left edge to make it wider. **⤢** on the card settings, the layers panel or a layer's tab pops it out into its own window: drag it by its title, resize it from its corner, and **⤡ Pop in** puts it back. Each window shows whichever layer is selected, and sizes and places are remembered.
- **+ Add** opens a menu: **Card…** opens a roomy pop-up with two tabs, **By entity** (your areas, devices and entities with search; tick entities and pick from live previews of suggested cards) and **By card** (every card type and Home Assistant's card gallery). The menu also adds text, shapes (rectangle, ellipse, line, triangle, polygon, star, gradient panel), adjustment layers and folders.
- **Card layers:** the **Card** tab shows Home Assistant's own editor for the layer's card; pop it out for more room. **Big editor with preview…** opens it beside a preview at the layer's size, and **Change card…** opens the card gallery.
- **Layers under others:** the selected layer can always be dragged, even where others cover it. Alt+click picks the next layer down under the pointer, right-click lists every layer under it, and locked layers let clicks through.
- **Right-click** a layer for its menu: edit or change card, duplicate, delete, arrange, folder, share space, lock scale, lock, hide, Free Transform, crop, copy and paste layers or styles.
- **?** shows every keyboard shortcut.
- **Conditions switch (top right of the canvas):** on, layers show and hide by their visibility conditions as on the dashboard, and so do HA conditional cards and per-card visibility inside a layer's card, at any depth (stacks included); off, every layer and sub-card shows so you can edit them all. HA's small preview follows the same switch. The dashboard is never affected.

**Free Transform (T, or Ctrl+T where the browser allows it):** drag the corner squares for perspective and the edge dots to slant. **Crop (C):** drag the four edges in; the layer keeps its size and position. Enter or Esc finishes. Both are also in the layer's **Transform and crop** settings.

**Gradient handles:** every gradient can be edited on the canvas: shape fills, layer backgrounds, gradient overlay effects (while the effect is open) and the card's background (while no layer is selected). Linear and radial gradients show a line: drag an end to turn it (Shift snaps to 15°), drag a colour along the line, click the line to add a colour, drag a colour off the line to remove it. Angle gradients show a ring with the colours on it and a handle that turns it.

**Folders:** select layers and press **Folder** (or right-click › Put in a folder). A folder's opacity, blend mode, effects and visibility apply to everything in it. An adjustment layer inside a folder only changes that folder. Click the folder in the list to select and move everything in it.

**Shared space:** select layers and press **Share space**. They become one box on the canvas; its ⚙ button opens the options: side by side, stacked, grid or take turns, the gap, the order, and for each member a simple *show when an entity is on*. Hidden members give their space to the others, so the dishwasher and the deep fryer can share one spot and split it when both are on.

**Adjustment layers** change the colours of everything under them, inside their box: hue shift, colorize, saturation, black and white, invert, sepia, brightness and contrast.

**Text layers** have a word-processor editor: select any part of the text and make it bold, italic, underlined or struck through, or change its font, size or colour, value blocks included; with nothing selected they apply to all the text. Left, centre and right align whole paragraphs. Line height and letter spacing are set for the whole layer. **＋ Value** inserts a live value from an entity as a block: pick the entity, then the value (its state or any attribute, each shown with what it holds now), and how to show it (rounding, unit, upper or lower case, what to show when there is nothing). Click a block later to change it. The font menu offers popular Google Fonts with previews, or type any Google Font name; these load from the internet on each device. **</>** shows the source, which stays readable: a small set of HTML tags around `{{ sensor.lounge_temperature | round(1) | unit }}` values. Plain text from older versions keeps working.

**Starter designs:** an empty card opens a gallery of ready-made designs (room photo with status pills, music player, weather, blinds, cameras and security), also in **+ Add › Starter design** and the Card tab. Previews use your own entities. Pick one, check which of your entities it uses (it suggests them) and add your own photos; optional entities left empty leave their layers out. On a card that has layers already, a design goes on top in its own folder, or replaces the card. New designs come from the repository's [templates](templates/) folder without a card update.

**Design files:** **⤓ Export design** in the Card tab saves the whole card in one file, with the pictures and videos you uploaded to Home Assistant packed inside. **⤒ Import design** opens one on any Home Assistant: it asks which entities to use and uploads the pictures again. A plain Layer Card YAML-as-JSON config opens too.

**Video:** **+ Add › Video** plays a file or link (MP4, WebM, transparent WebM too), a video you upload to Home Assistant's media, YouTube, a camera entity (Home Assistant's own stream, which is how RTSP cameras get in: browsers can't play `rtsp://`) or a WebRTC/go2rtc page. Loop or play once, sound, controls, tap to play or pause, play only while conditions pass, trim, speed, fit and a poster. **Green screen** makes green, blue or red see-through. Videos pause off screen. The card and any layer can have a video background too.

**Controls:** **+ Add** has controls the card draws itself, each with a **Style** menu:
- **Slider** (Classic, Pill, Flat, Neon, Line), **Knob** (Arc, Ring, Dial, Segments, Neon) and **Stepper** (Pill, Buttons, Minimal) change a value: brightness for lights, speed for fans, position for covers, volume for media players, temperature for climate, the value for numbers. Drag them with the mouse button held, scroll the wheel over them, or tap − and +.
- **Toggle** (Switch, iOS, Square, Label, Checkbox, Neon) turns things on and off.
- **Button** (Round, Pill, Square, Glass, Neon, Flat) toggles, runs a scene or script, presses a button entity, or does any action; it has its own text and an icon picked from a searchable grid of every Material Design icon, or an emoji, and lights up while its entity is on.
- **Choice** (Pill, Tabs, Chips, Dropdown) picks one option: input selects, thermostat modes, fan presets, media sources, light effects.
- **Gauge** (Bar, Ring, Speedometer, Battery) shows a value from any sensor, with a lowest and highest.
Colours, thickness, direction, arc and a value label are settable.

**Light-on photos:** take two photos of the room from the same spot, one with a light on. Put the off photo in the background and add the on photo with **+ Add › Light-on photo**: it fades in with the light's brightness.

**Clipping masks:** as in Photoshop, Alt+click a layer in the layers list (or press its ⬎ button, or right-click › Create clipping mask) to show it only inside the shape, text or picture under it, such as a photo inside big letters or a gradient inside a star. Clipped layers are indented with ↳ and the layer they clip to is underlined. Alt+click again to release. The same switch is in the layer's settings.

**Pop-out sections:** the Position, Transform, Motion, Effects, Visibility and Overrides sections of a layer each have **⤢** to open them in their own window, which follows the selected layer.

**Pictures from entities:** any picture field (picture layers, backgrounds) has **◉ From entity**, which uses a picture an entity provides, like a media player's album art (`{{ media_player.living_room.entity_picture }}`). It changes when the song does.

**Device layouts:** add a Phone or Tablet layout (or your own media query). While a layout is picked, moving, resizing, rotating and hiding change that layout only; the dashboard switches automatically.

**Several layers at once:** Shift or Ctrl click layers on the canvas or the list to select several. Drag one to move them all, or use the arrange buttons to align edges and centres or spread them out evenly.

**Grid and rulers:** turn on a grid (5 to 50 px) and rulers above the preview. Layers snap to the grid while it shows, and a readout shows the position, size or angle while you drag. These are saved in your browser, not in the card.

**Copy and paste:** Copy and Paste (Ctrl+C, Ctrl+V) move layers within a card or into another Layer Card. Ctrl+D duplicates. **Styles** copies a layer's look (opacity, background, colour, effects, radius, blend mode, mask and motion) onto other layers, and saved styles stay in your browser for every Layer Card.

**Undo** and **Redo** buttons (or Ctrl+Z, and Ctrl+Shift+Z or Ctrl+Y) step back and forward through your changes. A whole drag counts as one step.

## Example

```yaml
type: custom:layer-card
aspect_ratio: 16:9
layers:
  - name: Floor plan
    card:
      type: picture
      image: /local/floorplan.png
    x: 0
    y: 0
    width: 100
    height: 100
  - name: Lounge light
    card:
      type: tile
      entity: light.lounge
    x: 62%
    y: 40%
    width: 180px
    height: auto
    background: transparent
    shadow: { x: 0, y: 4, blur: 12, color: "rgba(0,0,0,0.4)" }
    overrides:
      - conditions:
          - condition: state
            entity: light.lounge
            state: "off"
        set:
          opacity: 0.4
          blur: 2
```

## Card options

| Option | Default | Description |
| --- | --- | --- |
| `layers` | required | List of layers, bottom first. The last layer is drawn in front. |
| `aspect_ratio` | `16:9` | Canvas shape, such as `16:9`, `4/3` or `1.5`. |
| `height` | | Fixed canvas height in px, such as `320px`. Overrides `aspect_ratio`. |
| `design` | | Design the card at a fixed screen size and scale it as one piece, so nothing slides around. `preset` is one of `iphone`, `iphone_max`, `ipad_97`, `ipad_102`, `ipad_11`, `ipad_pro_13`, `hd_16_9`, `4_3`; `orientation` is `portrait` or `landscape`; `width` and `height` are the design size in px (set these alone for a custom size). |
| `fit` | `width` | With `design`: `width` scales to the card's width, `screen` also keeps the whole card on screen. |
| `show_outside` | `false` | `true` lets layers show past the frame on the dashboard; by default they are cut off at the edge. |
| `design.pages` | `1` | Scrolling pages: the canvas is this many screens tall (`design.height` is one screen). Set per device layout too. In the editor: ＋ Add page under the canvas. |
| `background` | `default` | The layer card's own background: `default`, `transparent` or a CSS colour. |
| `background_gradient` | | A gradient behind the whole card (see the layer option). |
| `background_image` | | A picture behind the whole card: `{ url, fit, position, refresh }` (see the layer option). |
| `background_opacity` | `1` | Fades the card's own background only. |
| `scenes` | | Magic Move scenes: a list of `{ id, name, when }`. A scene shows while all its `when` conditions pass, or when a tap picks it. Each layer keeps what changes per scene (`x`, `y`, `width`, `height`, `rotation`, `opacity`, `hidden`, `background`, `color`, `radius`, `blur`) in its own `scenes`. |
| `magic_move` | | How layers move between scenes: `duration` (ms, default 700), `easing` (a CSS easing) and `stagger` (ms between one layer and the next). |
| `layouts` | | Device layouts: a list of `{ id, name, media, design }`. The first whose `media` query matches is used, with its own `design` size if set. Each layer keeps its position and size per layout in `layouts`. |

## Layer options

Lengths: a bare number or `NN%` is a percentage of the canvas; `NNpx` is pixels. Blur and shadow sizes are always px.

| Option | Default | Description |
| --- | --- | --- |
| `card` | | Any card config, built-in or custom. A layer has a `card`, `shape`, `text`, `picture`, `adjust`, `folder` or `share`. |
| `video` | | A video layer: `{ source: url/youtube/camera/webrtc, url, entity, loop, sound, controls, tap: toggle/none, play_when, start, end, speed, fit, position, poster, chroma: { color: green/blue/red, strength } }`. `url` can be a file, a `media-source://` address or a live value. |
| `control` | | A control layer: `{ type: slider/knob/toggle/button/stepper/select/gauge, style, entity, attribute, min, max, step, vertical, color, track, thumb, thickness, start_angle, sweep, label, text, icon, action, options }`. What it changes is picked from the entity's kind when `attribute` is left out. `style` is one of the looks listed above; `action` (buttons) is a Home Assistant action; `options` (choice) limits which options show. |
| `clip_to_below` | `false` | Clipping mask: shows the layer only inside the shape, text or picture of the layer below it. |
| `picture` | | A picture layer: `{ url, fit, position, fade_with }`; `fade_with` fades it in with a light's brightness (or fully when an entity is on); `url` can be a live value such as `{{ media_player.x.entity_picture }}`; `fit` is `contain` (default), `cover` or `stretch`. Transparent PNGs keep their see-through parts, so shadows, glows and strokes follow the outline. In the editor, **⤒ Upload** next to any picture field sends a picture from your device to Home Assistant and fills in its address. |
| `text` | | A text layer: `{ content, line_height, letter_spacing }` (older `size`, `weight`, `font`, `align`, `valign` and `color` still work as defaults). `content` is plain text or a safe subset of HTML (`b`, `i`, `u`, `s`, `span` and `div` with font, size, colour and alignment styles). Google Fonts named in `font` or the content load automatically. `content` can hold live values: `{{ sensor.x }}`, `{{ light.x.brightness }}`, `{{ sensor.x.last_changed }}`, `{{ now }}`, with filters (see [Values in text](#values-in-text)), or any Home Assistant template. |
| `adjust` | | An adjustment layer: `{ type, amount, color }`; `type` is `hue` (degrees), `colorize` (with `color`), `saturation`, `grayscale`, `invert`, `sepia`, `brightness` or `contrast` (%). |
| `folder` | | Makes this layer a folder (give it an `id`). Layers with `parent: <id>` sit inside it. A folder's `rotation`, `skew_x`, `skew_y` and `warp` turn, slant and add perspective to everything inside as one, around the area its layers fill (select the folder and press T). |
| `share` | | Makes this layer a shared space (give it an `id`): `{ arrange: row/column/grid/turns, gap, interval, align }`. Members have `parent: <id>`. |
| `id`, `parent` | | A folder's or shared space's id, and the container a layer sits in. |
| `name` | | Label used in the editor. |
| `x`, `y` | `0` | Position of the top-left corner. |
| `width` | `100%` | Layer width. |
| `height` | `auto` | Layer height, or `auto` to use the card's natural height. |
| `rotation` | `0` | Degrees, around the layer's centre. Sliders and other controls in a rotated, slanted or perspective layer follow the new direction. |
| `opacity` | `1` | 0 to 1. |
| `background` | `default` | `transparent` removes the child card's background, border and shadow; or any CSS colour or gradient. |
| `effects` | | Ordered list of effects, applied top to bottom. Each has a `type` and its settings, plus `enabled: false` to hide it. Types: `drop_shadow`, `inner_shadow`, `outer_glow`, `inner_glow`, `stroke`, `color_overlay`, `dominant_color`, `gradient_overlay`, `bevel_emboss`, `blur`, `backdrop_blur`, `brightness`, `contrast`, `saturation`, `hue_rotate`, `grayscale`, `invert`, `sepia`. A gradient overlay takes `gradient` (same as a shape's) and `opacity`. `dominant_color` fills the layer with the strongest colour of the picture it shows (its own picture, the biggest picture its card draws, such as album art, or its entity's picture); `fallback` is the colour until it is known. Colour and gradient overlays, inner shadow, inner glow and bevel also take a `blend` mode (multiply, screen, overlay and the rest); so do drop shadow, outer glow and stroke on shape, text, picture and control layers. Drop shadow, inner shadow, outer and inner glow and stroke take an `opacity`. |
| `color` | | Text and icon colour, such as `"#ffd600"`. Works with cards that use Home Assistant's theme colours. |
| `tint` | | Recolours everything visible in the layer, keeping its transparency. Best on layers with a transparent background, such as a clock. |
| `shadow` | | `{ x, y, blur, color }`, a CSS drop-shadow string, or `none`. Follows the card's shape. |
| `blur` | `0` | Blurs the layer itself, in px. |
| `backdrop_blur` | `0` | Frosted-glass blur of the layers behind, in px. |
| `radius` | | Corner radius in px (or any CSS length). Clips the layer's content to rounded corners. |
| `blend_mode` | `normal` | How the layer mixes with what is under it: `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`. |
| `mask` | | Fade or cut out part of the layer. `type`: `linear` (with `angle`), `radial`, `circle`, `ellipse` or `image` (with `url`). `start` and `end` set where the fade runs, in %. `invert: true` swaps the parts. As in Photoshop, the layer's effects and shadow follow the masked shape. |
| `transition` | | Milliseconds for changes to ease in, such as a value from an entity or an override switching on. |
| `animation` | | A loop: `type` is `spin`, `spin_reverse`, `pulse`, `breathe`, `float`, `bounce`, `shake`, `wobble`, `blink`, `glow`, `ring` or `move`; `duration` is seconds per loop; `x`/`y` (% distance), `scale`, `angle` (degrees), `fade` (lowest opacity), `brightness`, `glow_size`, `glow_color`, `delay` (s), `easing` (`linear`, `ease-in-out`, `spring`, `steps`…), `direction` (`reverse`, `alternate`) and `repeat` (times; empty is forever) tune it; `when` is a list of conditions it plays under (motion, the doorbell, an alarm). |
| `group` | | Older form of grouping: layers with the same group name are selected and moved together in the editor. Folders replace it. |
| `shape` | | Instead of `card`: a drawn shape. `type` is `rectangle`, `ellipse`, `line`, `triangle`, `polygon` or `star`; `fill` a colour, or `gradient: { type: linear/radial/conic, angle, colors: [...], stops: [...] }` (`stops` are each colour's position in %); `stroke`, `stroke_width`, `radius` (rectangle) and `sides` (polygon, star). |
| `background_gradient` | | Gradient behind the layer's card: `{ type: linear/radial/conic, angle, colors: [...] }`. |
| `background_video` | | Video behind the layer's card (or the whole card, at card level): the same options as a `video` layer. |
| `background_image` | | Picture behind the layer's card: `{ url, fit: cover/contain/stretch/tile, position, refresh }`. `refresh` loads it again every N minutes and fades to the new one, for random or changing pictures. |
| `background_opacity` | `1` | Fades only the background (colour, gradient or picture), not the card's content. |
| `auto_color` | | `true` picks light or dark text from what is behind the layer (colours, gradients, and pictures whose server allows it). `difference` inverts the layer against what is behind it. |
| `text_shadow` | | `true` adds a soft shadow behind text and icons for readability. |
| `skew_x`, `skew_y` | | Free Transform slant, in degrees. |
| `warp` | | Free Transform perspective: corner offsets `[tlx, tly, trx, try, brx, bry, blx, bly]` in % of the layer's size. |
| `crop` | | `{ top, right, bottom, left }` in % hidden from each edge. Effects and shadow follow the cropped edge, as in Photoshop. |
| `tap_action`, `hold_action`, `double_tap_action` | | Home Assistant actions (toggle, more-info, navigate, url, perform-action, assist) that make any layer a button. They take over from the card's own taps. `entity` sets the entity they use. `action: layer-card` works inside the card instead (see [Popups, tabs and pages](#popups-tabs-and-pages)). |
| `lock_scale` | | `{ width, height }` base size in px. The card is laid out at that size and zoomed to fill the layer, so resizing makes its contents bigger or smaller. Toggle it with ⤡ in the layers panel. |
| `live_in_editor` | `false` | Camera cards (built-in, WebRTC, Frigate) show a still snapshot while any Layer Card editor is open, and every camera layer pauses while the card is off screen or the tab is hidden. `true` keeps the live video in the editor. |
| `interactive` | `true` | `false` lets taps pass through to the layers below. |
| `overflow` | `visible` | When the card inside is bigger than the layer (say a calendar on a busy week): `visible` lets it spill out, `scroll` scrolls inside the layer, `clip` cuts it off. |
| `hidden` | `false` | Hides the layer. |
| `pinned` | `false` | On a scrolling page (`design.pages` above 1), the layer stays put on screen while the rest scrolls. |
| `locked` | `false` | Editor only: stops the layer being dragged. |
| `css` | | Extra CSS declarations for the layer wrapper. |
| `visibility` | | Conditions that must all pass for the layer to show. |
| `overrides` | | Rules of `conditions` + `set`. For each setting, the first matching rule wins. |

## Values in text

Text layers (and picture and video addresses) can show live values. The card works these out itself:

| Write | Shows |
| --- | --- |
| `{{ sensor.power }}`, `{{ light.lounge.brightness }}` | The state, or an attribute |
| `{{ binary_sensor.door.last_changed \| ago }}` | How long ago: "5 minutes ago" |
| `{{ now \| time }}`, `{{ now \| date('long') }}` | A clock or today's date (`short`, `medium`, `long`, `full`) |
| `{{ sensor.next_alarm \| datetime }}` | A date and time from a state |
| `{{ sensor.power \| number(1) }}` | A number in your language: 1,234.5 or 1.234,5 |
| `{{ sensor.power \| divide(1000) \| round(2) }} kW` | Maths: `multiply`, `divide`, `add`, `subtract`, `abs` |
| `{{ cover.garage \| map('open', 'Open!', 'closed', 'Shut') }}` | Other words for states (a last odd value is the fallback) |
| `{{ sensor.x \| round(1) \| unit }}`, `upper`, `lower`, `title`, `default('n/a')`, `replace('a', 'b')` | As before |

In the text editor, a value block's **Show as** menu sets these. Anything else, such as
`{{ states('sensor.a') | float + states('sensor.b') | float }}` or text with `{% if %}` blocks, is sent to Home
Assistant and kept up to date, so any template that works in Home Assistant works here.

## Popups, tabs and pages

A tap can show, hide or toggle layers inside the card, with no helper entity in Home Assistant. In **Tap actions**
(or a button control's **When tapped**) pick **In this card**, then choose what happens to each layer. Layers are
named by their `id` (folders have one) or their name.

```yaml
# A popup: a hidden folder, a button that opens it and a close button inside it
- name: Lights button
  card: { type: tile, entity: light.lounge }
  tap_action: { action: layer-card, show: lights_popup }
- name: Lights popup
  id: lights_popup
  folder: {}
  hidden: true
- name: Close
  parent: lights_popup
  shape: { type: ellipse, fill: "#0008" }
  tap_action: { action: layer-card, hide: lights_popup }
```

`show`, `hide` and `toggle` take one name or a list, so tabs are a button that shows one folder and hides the
others. `page: 2` scrolls a scrolling design (`design.pages`) to that page. `reset_after: 10` puts everything back
after 10 seconds, for a popup that closes itself. What a tap shows or hides lasts until the page is reloaded.

## Magic Move: scenes

A scene is another arrangement of the same layers: day and night, movie mode, someone arriving. In the editor open
**View › Scenes (Magic Move)**, add a scene and move, resize, recolour, fade or hide layers while it's picked. On the
dashboard every layer glides to its new place when the scene changes; layers the scene hides fade out, and layers it
shows fade in.

```yaml
scenes:
  - id: movie
    name: Movie
    when: [{ condition: state, entity: media_player.tv, state: playing }]
magic_move: { duration: 800, stagger: 40 }
layers:
  - name: Lights panel
    shape: { type: rectangle, fill: "#0006", radius: 20 }
    x: 5
    y: 10
    width: 40
    height: 60
    scenes:
      movie: { x: 5, y: 80, height: 15, opacity: 0.6 }
```

A tap can switch scene too: **In this card › Switch scene** (`tap_action: { action: layer-card, scene: movie }`;
`scene: ""` goes back to the base, `scene: next` goes round them all).

## Building faster

- **New card**: File › New picks a screen size, movement, background and what to start from.
- **Describe it (AI builder)**: File › Describe it. Say what you want; Home Assistant's
  [AI Task](https://www.home-assistant.io/integrations/ai_task/) designs the card with your own entities, and Layer
  Card leaves out anything that isn't in your home. Needs an AI integration (OpenAI, Google Gemini, Anthropic,
  Ollama…) picked under Settings › System › General › AI suggestions. Undo puts the card back.
- **Photoshop and Figma**: File › Photoshop or Figma (PSD, SVG). Every layer of the file becomes a layer in the same
  place; groups become folders; Photoshop text stays editable text. From Figma, select a frame and Export › SVG
  (untick "Outline text" to keep text editable). Pictures are uploaded to Home Assistant. The PSD reader
  ([ag-psd](https://github.com/Agamnentzar/ag-psd), MIT) loads from cdn.jsdelivr.net the first time it's used.
- **On a phone**: the editor turns into a full-screen canvas with tabs along the bottom (Move, Layers, Add,
  Settings, View). Layers and settings slide up as sheets; pinch to zoom, drag the empty background to pan, hold a
  layer for its menu, and use the ✥ nudge pad for exact moves.

## Values from entities

`x`, `y`, `width`, `height`, `rotation`, `opacity`, `background` and `color` can follow an entity instead of
holding a fixed value. In the editor, press 🔗 next to the setting.

```yaml
# Turn a compass needle with the wind bearing
rotation:
  entity: sensor.wind
  attribute: bearing
# Fade a layer in as the battery fills: 0–100 % becomes opacity 0.2–1
opacity:
  entity: sensor.phone_battery
  min: 0
  max: 100
  from: 0.2
  to: 1
# Slide a marker across the card (unit: px for pixels)
x:
  entity: sensor.progress
  min: 0
  max: 100
  from: 5
  to: 90
# Pick a colour from the state
color:
  entity: light.lounge
  map:
    "on": "#ffc107"
    "off": "#9e9e9e"
    default: white
```

With `min` and `max` the number is mapped onto `from`..`to` and kept inside that range. With `map` the state
is looked up. Otherwise the value is used as it is. `default` is used while the entity is missing or not a number.
While a setting follows an entity, dragging in the preview leaves it alone.

## Conditions

The same format as Home Assistant's card visibility conditions:

- `state`: `entity`, `state` or `state_not` (a value or a list)
- `numeric_state`: `entity`, `above`, `below` (numbers or other entity ids)
- `screen`: `media_query`, such as `"(min-width: 1024px)"`
- `user`: `users`, a list of user ids
- `time`: `after`, `before` (HH:MM, browser time), `weekdays`
- `location`: `locations`, zones of the current user's person; or `target` (zones by `entity_id`, `area_id`, `floor_id`, `label_id`) with `match_mode` (`any_zone` or `active_zone`), and `away`
- `zone`: `entity_id` (people or trackers) and `zone`
- `sun`: `after`, `before` (`sunrise` or `sunset`), `after_offset`, `before_offset` (`-01:00:00`)
- `template`: `value_template`, worked out by Home Assistant and updated live
- `device`: Home Assistant's Device choice (is on, is playing, is open, motion, positions and the rest)
- `and`, `or`, `not`: nested `conditions`

`state` and `numeric_state` also accept `attribute`.

## Development

```sh
npm install
npm test
npm run build   # writes dist/layer-card.js
npm run e2e     # browser tests of the built card (needs Playwright's Chromium: npx playwright install chromium)
```

Source is in `src/` (Lit + TypeScript), tests in `test/` (Vitest). `npm run watch` rebuilds on save; copy
`dist/layer-card.js` to your Home Assistant's `/config/www/` to try it.

To release, add a section for the new version to `CHANGELOG.md`, bump `version` in `package.json` and
`CARD_VERSION` in `src/layer-card.ts`, run `npm run build`, and push to `main`. GitHub Actions tests, builds and
publishes a GitHub release with `layer-card.js` attached and the changelog section as its notes, which HACS installs.

## Contributing and support

Bug reports and ideas are welcome in [Issues](https://github.com/wayj84/layer-card/issues): please include your card
YAML, Layer Card and Home Assistant versions, and any browser console errors. Pull requests are welcome too; run
`npm run typecheck && npm test` first.

## License

[MIT](LICENSE)

## Keyboard and screen readers

Sliders, knobs and steppers take the arrow keys, Page Up and Down, Home and End. Toggles switch with Space or Enter.
Layers with tap actions can be reached with Tab and pressed with Enter. Controls are announced with their entity's
name and value. Loop animations stop when the device is set to reduce motion.

## Browser support

Tested in Chrome (desktop and the Home Assistant app on Android) and in Safari and the Home Assistant app on iOS.
The Dropper button only shows in browsers that have an eyedropper (Chrome and Edge); Safari's own colour picker has
one built in. Please open an issue if something looks wrong in your browser.
