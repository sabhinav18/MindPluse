# MindPulse — Student Mental Health Predictor (Frontend)

A React + Tailwind frontend for your FastAPI mental health prediction backend, with an animated
WebGL particle background (ReactBits `Particles`, JS-CSS variant) and an interactive score gauge.

## 1. Install dependencies

```bash
npm install
```

This installs `react`, `react-dom`, `ogl` (needed by the Particles component), `lucide-react`
(icons), and the Tailwind/Vite tooling.

## 2. Run your FastAPI backend

In a separate terminal, from your backend project folder:

```bash
uvicorn main:app --port 8000 --reload
```

Make sure `Mental_Health_Model.pkl` sits next to `main.py`. The frontend expects the API at
`http://127.0.0.1:8000` (see `API_BASE` in `src/App.jsx` — change it if you use a different port).

CORS is already open (`allow_origins=["*"]`) in your backend, so no proxy config is needed.

## 3. Run the frontend

```bash
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## Project structure

```
src/
  components/
    Particles/Particles.jsx   ReactBits particle background (JS-CSS variant)
    Particles/Particles.css
    ui/FormControls.jsx       Reusable glass inputs, selects, sliders
    ScoreGauge.jsx            Animated arc gauge for the predicted score
  App.jsx                     Form + fetch("/predict") + result states
  index.css                   Tailwind + custom slider/scrollbar styles
```

## Notes

- The form fields map 1:1 to the `StudentData` Pydantic model — no backend changes required.
- `country` is a free-text field (with autocomplete suggestions for the countries your model
  groups explicitly); everything else uses selects/sliders matching the `Literal` types and
  numeric ranges from your model.
- The result panel shows idle, loading, error, and success states, with the success state
  rendering an animated 0–10 gauge color-coded by zone (needs attention / moderate / thriving).
