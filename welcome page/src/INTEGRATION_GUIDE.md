# SasyaYojana - Integration Guide

## 🚀 Quick Start

This project has been converted to **JSX format** for use with Vite and vanilla JavaScript/React setup.

### Prerequisites

Make sure you have these installed in your Vite project:

```bash
npm install react react-dom
npm install lucide-react
```

### File Structure

```
src/
├── App.jsx                          # Main app component
├── components/
│   ├── Header.jsx                   # Navigation header
│   ├── HeroSection.jsx              # Hero with gradient background
│   ├── FeaturesSection.jsx          # Features grid
│   ├── VoiceAssistantSection.jsx    # AI voice interface
│   ├── CallToActionSection.jsx      # Benefits and stats
│   ├── AnimatedEntrySection.jsx     # Progress animation
│   └── Footer.jsx                   # Footer with links
└── styles/
    └── globals.css                  # Tailwind + custom animations
```

### Setup Steps

1. **Copy the files** to your Vite project's `src` directory

2. **Update your `main.jsx`** (or `index.jsx`):

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

3. **Update your `index.html`**:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SasyaYojana - AI Farm Assistant</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

4. **Install Tailwind CSS v4** (if not already):

```bash
npm install tailwindcss@next @tailwindcss/vite@next
```

5. **Update `vite.config.js`**:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

6. **Run your project**:

```bash
npm run dev
```

## 🎨 Design Features

### Minimal & Clean
- **No heavy animations** - Simple, smooth transitions
- **Soft gradients** - Earthy green, blue, and amber tones
- **Clean typography** - Poppins font for readability
- **White space** - Breathing room for content

### Color Palette
- **Primary Green**: `#4caf50` (Earth Green)
- **Forest Green**: `#2d5016` (Deep Green)
- **Sky Blue**: `#03a9f4` (Accent)
- **Wheat Yellow**: `#ffd54f` (Highlights)
- **Soil Brown**: `#795548` (Secondary)

### Responsive
- Mobile-first design
- Breakpoints: `sm:640px`, `md:768px`, `lg:1024px`
- Touch-friendly buttons and interactions

## 🔧 Customization

### Change Colors
Edit `/styles/globals.css` custom properties:

```css
:root {
  --earth-green: #4caf50;
  --forest-green: #2d5016;
  --leaf-green: #8bc34a;
  /* ... */
}
```

### Update Content
- **Languages**: Edit `Header.jsx` languages array
- **Features**: Modify `FeaturesSection.jsx` features array
- **Questions**: Update `VoiceAssistantSection.jsx` questions array
- **Stats**: Change numbers in `HeroSection.jsx` and `CallToActionSection.jsx`

### Add New Sections
Create a new component in `/components/` and import it in `App.jsx`:

```jsx
import NewSection from "./components/NewSection";

// Add to App return
<NewSection />
```

## 📱 Components Overview

### Header
- Language selector (6 Indian languages)
- Minimal navigation
- Get Started CTA

### Hero Section
- Gradient background with subtle animations
- Main headline and tagline
- Stats showcase (farmers, success rate, crops)

### Features Section
- 4 main features with icons
- 4 additional benefits
- Animated progress bars

### Voice Assistant
- Interactive microphone button
- Listening state with pulse effect
- Example questions users can ask

### Call to Action
- Benefits list
- Stats grid
- Key selling points

### Animated Entry
- Growth stage visualization
- Progress bar animation
- Success state

### Footer
- Links and resources
- Social media icons
- Contact information

## 🎯 Performance Tips

1. **Lazy load images** if you add photos
2. **Code split** large sections with React.lazy()
3. **Minimize animations** on low-end devices
4. **Use production build** for deployment

## 📦 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## 🐛 Troubleshooting

**Tailwind not working?**
- Check `globals.css` is imported in `main.jsx`
- Verify Tailwind is installed and configured

**Icons not showing?**
- Ensure `lucide-react` is installed
- Check import statements

**Animations not smooth?**
- Check browser DevTools for performance
- Reduce animation complexity if needed

## 📄 License

This project is designed for agricultural education and farmer empowerment.

---

Made with ❤️ for farmers worldwide 🌾
