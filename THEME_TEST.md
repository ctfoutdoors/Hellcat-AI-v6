# HellcatAI Theme Testing Guide

## How to Test the HellcatAI Theme

1. **Navigate to Settings**
   - Click on "Settings" in the left sidebar (bottom section)

2. **Select HellcatAI Theme**
   - Under "Design & Appearance" section
   - Click the "Color Theme" dropdown
   - Select "HellcatAI - Dark slate with vibrant green accents"

3. **Verify Theme Applied**
   - The page should immediately change to:
     - **Background**: Dark slate (#0f172a)
     - **Primary Color**: Vibrant green (#10b981)
     - **Text**: Almost white (#f8fafc)
     - **Cards**: Slate-800 (#1e293b)

## Browser Console Test

Open browser console (F12) and run:

```javascript
// Check current theme
console.log('Current theme:', document.documentElement.getAttribute('data-theme'));

// Check if HellcatAI CSS is loaded
const styles = getComputedStyle(document.documentElement);
console.log('Background color:', styles.getPropertyValue('--background'));
console.log('Primary color:', styles.getPropertyValue('--primary'));

// Manually set HellcatAI theme
document.documentElement.setAttribute('data-theme', 'hellcat');
localStorage.setItem('hellcat-theme', 'hellcat');
```

## Expected CSS Variables (HellcatAI Theme)

```css
--background: 222 47% 11%;        /* #0f172a - dark slate */
--foreground: 210 40% 98%;        /* #f8fafc - almost white */
--primary: 142 76% 36%;           /* #10b981 - emerald-500 */
--card: 215 28% 17%;              /* #1e293b - slate-800 */
```

## Troubleshooting

If theme doesn't apply:

1. **Clear browser cache** (Ctrl+Shift+Delete)
2. **Hard refresh** (Ctrl+Shift+R)
3. **Check localStorage**: Open console and run `localStorage.getItem('hellcat-theme')`
4. **Verify CSS loaded**: Check Network tab for index.css file

## Theme Implementation Status

✅ CSS theme definition exists in `client/src/index.css`
✅ Theme type added to TypeScript (`Theme` type includes "hellcat")
✅ Settings page includes HellcatAI option
✅ ThemeContext sets `data-theme` attribute correctly
✅ localStorage persistence enabled

The theme should work! If it doesn't apply visually, it's likely a browser cache issue.
