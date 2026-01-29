import { useControls, LevaPanel, useCreateStore } from "leva";
import RevealWaveImage from "./components/RevealWaveImage";

const DEMO_IMAGE =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80";

function App() {
  const store = useCreateStore();

  const controls = useControls(
    {
      revealRadius: { value: 0.5, min: 0.05, max: 0.5, step: 0.01 },
      revealSoftness: { value: 1, min: 0, max: 1, step: 0.01 },
      pixelSize: { value: 2, min: 1, max: 10, step: 1 },
      waveSpeed: { value: 0.2, min: 0, max: 2, step: 0.1 },
      waveFrequency: { value: 0.7, min: 1, max: 20, step: 0.5 },
      waveAmplitude: { value: 0.5, min: 0, max: 1, step: 0.05 },
      mouseRadius: { value: 0.5, min: 0.05, max: 0.5, step: 0.01 },
    },
    { store },
  );

  const levaTheme = {
    colors: {
      accent1: "#ffffff",
      accent2: "#888888",
      accent3: "#ffffff",
      highlight1: "#ffffff",
      highlight2: "#cccccc",
      highlight3: "#ffffff",
      elevation1: "#0a0a0a",
      elevation2: "#141414",
      elevation3: "#1a1a1a",
    },
  };

  return (
    <>
      {/* Desktop: Fixed position panel */}
      <div className="leva-desktop">
        <LevaPanel
          store={store}
          titleBar={{ title: "Controls" }}
          theme={levaTheme}
        />
      </div>

      <div className="container">
        <header>
          <h1>Reveal Wave Image</h1>
          <p className="subtitle">
            Interactive image component with dithering, waves, and mouse reveal
            effect
          </p>
        </header>

        <div className="canvas-container">
          <RevealWaveImage
            src={DEMO_IMAGE}
            revealRadius={controls.revealRadius}
            revealSoftness={controls.revealSoftness}
            pixelSize={controls.pixelSize}
            waveSpeed={controls.waveSpeed}
            waveFrequency={controls.waveFrequency}
            waveAmplitude={controls.waveAmplitude}
            mouseRadius={controls.mouseRadius}
          />
        </div>

        {/* Mobile: Inline panel */}
        <div className="leva-mobile">
          <LevaPanel
            store={store}
            fill
            flat
            titleBar={{ title: "Controls" }}
            theme={levaTheme}
          />
        </div>

        <footer>
          <p>
            Built by{" "}
            <a href="https://hinedy.vercel.app/" target="_blank" rel="noopener">
              hinedy
            </a>{" "}
            · Get it on{" "}
            <a
              href="https://21st.dev/community/components/hinedy/reveal-wave-image/default"
              target="_blank"
              rel="noopener"
            >
              21st.dev
            </a>
          </p>
        </footer>
      </div>
    </>
  );
}

export default App;
