import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         'primary-dark-red': '#2d1414',
//         'primary-deep-red': '#1a0a0a',
//         'primary-bright-red': '#4a0404',
//         'accent-gold': '#facc15',
//         'accent-yellow': '#fde047',
//         'text-muted': 'rgba(255, 255, 255, 0.6)',
//         'card-bg': 'rgba(255, 255, 255, 0.05)',
//         'border-faint': 'rgba(255, 255, 255, 0.1)',
//       },
//       animation: {
//         blob: 'blob 7s infinite',
//       },
//       keyframes: {
//         blob: {
//           '0%': {
//             transform: 'translate(0px, 0px) scale(1)',
//           },
//           '33%': {
//             transform: 'translate(30px, -50px) scale(1.1)',
//           },
//           '66%': {
//             transform: 'translate(-20px, 20px) scale(0.9)',
//           },
//           '100%': {
//             transform: 'translate(0px, 0px) scale(1)',
//           },
//         },
//       },
//     },
//   },
//   plugins: [],
// }
