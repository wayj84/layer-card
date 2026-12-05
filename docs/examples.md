# Layer Card examples

Each example is a complete card. Paste it in the card's YAML editor, then change the entities to your own.

## 1. Wall tablet: clock and weather over a photo

Designed at the iPad size, so it fills the tablet and keeps its layout on a phone.

```yaml
type: custom:layer-card
design: { preset: ipad_11, orientation: landscape, width: 1180, height: 820 }
fit: screen
background: transparent
layers:
  - name: Photo
    card: { type: picture, image: /local/wallpaper.jpg }
    x: 0
    y: 0
    width: 100
    height: 100
    radius: 0
  - name: Darken the bottom
    card: { type: markdown, content: " " }
    x: 0
    y: 55
    width: 100
    height: 45
    background: "#000"
    mask: { type: linear, angle: 0, start: 0, end: 100 }
    interactive: false
  - name: Clock
    card: { type: clock, clock_size: large }
    x: 4%
    y: 66%
    width: 40%
    height: auto
    background: transparent
    color: white
    effects:
      - { type: drop_shadow, x: 0, y: 2, blur: 8, color: "rgba(0,0,0,0.6)" }
  - name: Weather
    card: { type: weather-forecast, entity: weather.home, show_forecast: false }
    x: 60%
    y: 68%
    width: 36%
    height: auto
    background: "rgba(255,255,255,0.12)"
    radius: 20
    effects:
      - { type: backdrop_blur, amount: 14 }
```

## 2. Floor plan with lights that glow when on

```yaml
type: custom:layer-card
aspect_ratio: 16:10
layers:
  - name: Plan
    card: { type: picture, image: /local/floorplan.png }
    x: 0
    y: 0
    width: 100
    height: 100
  - name: Lounge light
    card: { type: button, entity: light.lounge, show_name: false }
    x: 22%
    y: 35%
    width: 64px
    height: 64px
    background: transparent
    radius: 32
    transition: 400
    color:
      entity: light.lounge
      map: { "on": "#ffc107", "off": "#9e9e9e" }
    overrides:
      - conditions: [{ condition: state, entity: light.lounge, state: "on" }]
        set:
          effects:
            - { type: outer_glow, color: "#ffc107", size: 18 }
```

## 3. Wind compass: a needle that turns with the wind

```yaml
type: custom:layer-card
design: { width: 400, height: 400 }
layers:
  - name: Dial
    card: { type: picture, image: /local/compass-dial.png }
    x: 0
    y: 0
    width: 100
    height: 100
  - name: Needle
    card: { type: picture, image: /local/compass-needle.png }
    x: 45
    y: 10
    width: 10
    height: 80
    background: transparent
    transition: 1500
    rotation: { entity: sensor.wind_bearing }
  - name: Speed
    card: { type: entity, entity: sensor.wind_speed }
    x: 30
    y: 70
    width: 40
    height: auto
    background: transparent
```

## 4. A fan icon that spins only while the fan is on

```yaml
type: custom:layer-card
aspect_ratio: 1
layers:
  - name: Fan
    card: { type: button, entity: fan.bedroom }
    x: 0
    y: 0
    width: 100
    height: 100
    overrides:
      - conditions: [{ condition: state, entity: fan.bedroom, state: "on" }]
        set:
          animation: { type: spin, duration: 1.5 }
```

## 5. Alert that pulses when a door is left open

```yaml
type: custom:layer-card
aspect_ratio: 3:1
layers:
  - name: Garage
    card: { type: tile, entity: cover.garage_door }
    x: 0
    y: 0
    width: 100
    height: 100
  - name: Warning
    card: { type: markdown, content: "⚠️ **Garage open**" }
    x: 60
    y: 10
    width: 36
    height: auto
    background: "#d32f2f"
    color: white
    radius: 12
    animation: { type: pulse }
    visibility:
      - { condition: state, entity: cover.garage_door, state: open }
```

## 6. Battery level as a filling bar

```yaml
type: custom:layer-card
aspect_ratio: 6:1
layers:
  - name: Track
    card: { type: markdown, content: " " }
    x: 0
    y: 0
    width: 100
    height: 100
    background: "rgba(127,127,127,0.2)"
    radius: 12
  - name: Fill
    card: { type: markdown, content: " " }
    x: 0
    y: 0
    height: 100
    radius: 12
    transition: 800
    width: { entity: sensor.phone_battery, min: 0, max: 100, from: 0, to: 100 }
    background:
      entity: binary_sensor.phone_charging
      map: { "on": "#43a047", default: "#03a9f4" }
  - name: Label
    card: { type: entity, entity: sensor.phone_battery }
    x: 2
    y: 0
    width: 50
    height: auto
    background: transparent
```

## Tips

- **Pick a screen first.** Under Canvas choose the device the card is for. The layout then scales as one piece everywhere else.
- **Use overrides for anything that changes.** Any setting, including effects and animations, can switch with conditions.
- **Untick "Taps reach this layer"** on decorative layers so taps fall through to the cards below.
- **Save looks you like as Styles**, such as a frosted glass panel, and apply them to new layers in one click.
