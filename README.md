# Reveal Wave Image

An interactive React component featuring:

- **B&W Dithering Effect** with Bayer 4x4 pattern
- **Animated Waves** with customizable speed, frequency, and amplitude
- **Mouse Flashlight Reveal** that shows the original color
- **Interactive Ripples** that follow your cursor

[![Get it on 21st.dev](https://img.shields.io/badge/21st.dev-Get%20Component-black?style=for-the-badge)](https://21st.dev/community/components/hinedy/reveal-wave-image/default)

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 🎮 Props

| Prop             | Type     | Default  | Description                   |
| ---------------- | -------- | -------- | ----------------------------- |
| `src`            | `string` | required | Image URL                     |
| `revealRadius`   | `number` | `0.5`    | Size of the color reveal area |
| `revealSoftness` | `number` | `1.0`    | How soft the reveal edge is   |
| `pixelSize`      | `number` | `2`      | Size of dithering pixels      |
| `waveSpeed`      | `number` | `0.2`    | Speed of wave animation       |
| `waveFrequency`  | `number` | `0.7`    | Frequency of waves            |
| `waveAmplitude`  | `number` | `0.5`    | Intensity of wave distortion  |
| `mouseRadius`    | `number` | `0.5`    | Radius of mouse ripple effect |
| `className`      | `string` | `""`     | Additional CSS classes        |

## 📦 Dependencies

- `three`
- `@react-three/fiber`
- `@react-three/drei`
- `leva` (for playground controls)

## 📄 License

MIT
