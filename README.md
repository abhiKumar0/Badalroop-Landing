
# BadalRoop Landing Page

This folder contains the source code for the BadalRoop application's landing page.

## How to Integrate

This landing page is designed to be integrated into your existing React application.

1.  **Place this `landing` folder** inside your project's `src` directory.

2.  **Install Dependencies**: If you haven't already, install the required packages.

    ```powershell
    npm install framer-motion lucide-react react-router-dom
    ```

3.  **Update Your Main Router**: In your main application router (e.g., `App.jsx` or `main.jsx`), import the `LandingApp` component and add it to your routes.

    ```jsx
    // In your main router file (e.g., src/App.jsx)
    import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
    import LandingApp from './landing/LandingApp';
    // ... other imports

    function App() {
      return (
        <Router>
          <Routes>
            {/* Your other application routes */}
            <Route path="/home" element={<div>Your App Home</div>} />

            {/* Add the landing page routes */}
            <Route path="/landing/*" element={<LandingApp />} />

            {/* Optional: Make the landing page the default route */}
            <Route path="/" element={<LandingApp />} />
          </Routes>
        </Router>
      );
    }

    export default App;
    ```

## How to Run Locally (Windows PowerShell)

From the root of your frontend project (`d:\Dev\Projects\Badalroop\frontend`):

1.  **Install all project dependencies**:

    ```powershell
    npm install
    ```

2.  **Start the development server**:

    ```powershell
    npm run dev
    ```

3.  **Open your browser** and navigate to `http://localhost:5173/landing` (or the root `http://localhost:5173/` if you configured it as the default route).

## Customization

### 1. Tailwind Theme Colors

To add the BadalRoop theme to your project, extend your `tailwind.config.js` file with the following colors. **Do not replace** your existing config, but merge this `extend` block.

```javascript
// tailwind.config.cjs

module.exports = {
  // ... your existing config
  theme: {
    extend: {
      colors: {
        'primary-dark-red': '#2d1414',
        'primary-deep-red': '#1a0a0a',
        'primary-bright-red': '#4a0404',
        'accent-gold': '#facc15',
        'accent-yellow': '#fde047',
        'text-muted': 'rgba(255, 255, 255, 0.6)',
        'card-bg': 'rgba(255, 255, 255, 0.05)',
        'border-faint': 'rgba(255, 255, 255, 0.1)',
      },
      animation: {
        blob: 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
          '33%': {
            transform: 'translate(30px, -50px) scale(1.1)',
          },
          '66%': {
            transform: 'translate(-20px, 20px) scale(0.9)',
          },
          '100%': {
            transform: 'translate(0px, 0px) scale(1)',
          },
        },
      },
    },
  },
  plugins: [],
}
```

### 2. Replacing Placeholders

Several files contain placeholders that you must replace with your actual data:

-   **Download Links**: Open `src/landing/components/DownloadButtons.jsx` and replace the `example.com` URLs in the `downloadLinks` object with your actual release artifact URLs.
-   **Checksums**: Open `src/landing/pages/Download.jsx` and replace the `PLACEHOLDER_SHA256_...` strings with the real checksums for your files.
-   **Team Information**: Open `src/landing/pages/About.jsx` and edit the `teamMembers` array with your team's details. Replace the placeholder avatars from `i.pravatar.cc`.
-   **Release Notes**: Open `src/landing/components/ReleaseNotes.jsx` and update the `releases` array with your version history.
-   **Assets**: 
    -   Replace `src/landing/assets/logo.svg` with your app's logo.
    -   Replace `src/landing/assets/hero-illustration.svg` with a custom illustration.
    -   Replace `src/landing/assets/screenshot-1.png` with a real screenshot of your application.

## QA Checklist Before Shipping

-   [ ] **Responsiveness**: Test on various screen sizes (mobile, tablet, desktop).
-   [ ] **Download Links**: Verify all OS download links point to the correct files.
-   [ ] **Lighthouse Score**: Aim for a performance score of >= 85.
-   [ ] **Accessibility**: Run a screen reader and ensure all interactive elements are focusable and have proper `aria-labels`.
-   [ ] **Cross-browser Testing**: Check on Chrome, Firefox, and Safari/Edge.
