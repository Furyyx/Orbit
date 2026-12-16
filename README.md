# Orbit OS

An interactive round smartwatch prototype built with HTML, CSS, JavaScript and Canvas. It runs in a browser on desktop or mobile.

## Run locally

Open `index.html` directly or serve the project directory with Python 3.

```sh
python -m http.server 8000
```

Visit [localhost:8000](http://localhost:8000). The prototype needs no build step, API keys or external packages.

## Use the watch

- Tap a reading to see activity, heart rate or weather details.
- Swipe sideways or use the left and right arrow keys to change screens. The crown returns to the face.
- Choose **Customize** to change the dial, colors, units, time format or motion. Press **F** for focus mode.
- Tap **Ask Orbit** and try “How many steps are left?”, “Plan my walk” or “Start a 30 second timer”.

The clock and countdowns use your device. Keep the tab open for timer alerts. Activity, pulse, battery and weather readings are examples. This is a browser prototype with no connection to watch hardware.

## Assistant and privacy

`intent.js` classifies typed requests locally using a small set of labeled examples and a weighted nearest-neighbors model. `orbit.js` calculates results and runs the supported watch actions. Questions outside those actions may be misunderstood. Voice input requires browser support and microphone permission. Your browser may send audio to its speech service for transcription.

## Fonts

The bundled Inter and Manrope font subsets have separate SIL Open Font Licenses in the [type](type/) directory.
