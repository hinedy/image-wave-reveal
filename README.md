# Reveal Wave Image

An interactive React component featuring:

- **B&W Dithering Effect** with Bayer 4x4 pattern
- **Animated Waves** with customizable speed, frequency, and amplitude
- **Mouse Flashlight Reveal** that shows the original color
- **Interactive Ripples** that follow your cursor

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 🎮 Props

| Prop             | Type     | Default  | Description                   |
| ---------------- | -------- | -------- | ----------------------------- |
| `src`            | `string` | required | Image URL                     |
| `revealRadius`   | `number` | `0.2`    | Size of the color reveal area |
| `revealSoftness` | `number` | `0.5`    | How soft the reveal edge is   |
| `pixelSize`      | `number` | `3`      | Size of dithering pixels      |
| `waveSpeed`      | `number` | `0.5`    | Speed of wave animation       |
| `waveFrequency`  | `number` | `3.0`    | Frequency of waves            |
| `waveAmplitude`  | `number` | `0.2`    | Intensity of wave distortion  |
| `mouseRadius`    | `number` | `0.2`    | Radius of mouse ripple effect |
| `className`      | `string` | `""`     | Additional CSS classes        |

## 📦 Dependencies

- `three`
- `@react-three/fiber`
- `@react-three/drei`
- `leva` (for playground controls)

## 📄 License

MIT
