# 🚀 Quick Start Guide

## What Just Happened?

Your codebase has been refactored from a flat, mixed structure into a clean, modular architecture. Everything still works the same way, but it's now much more organized and maintainable!

## 5-Minute Setup

### Step 1: Verify Everything Works
```bash
cd finqual-web
# install dependencies first (required once)
npm install
# On Windows PowerShell: if `npm`/`vite` is blocked, run `npm.cmd run dev`
npm run dev
```
Visit `http://localhost:5173` - everything should work!

### Step 2: Clean Up Old Files (Optional)
The old files are still in the root `src/` directory. Delete them:

```bash
# Remove old component files
rm src/CookieConsent.jsx
rm src/DocsDropdown.jsx
rm src/ScrollToTop.jsx
rm src/GoogleSheets.jsx

# Remove old directories
rm -rf data/
rm -rf pages/

# On Windows (PowerShell):
Remove-Item src/CookieConsent.jsx
Remove-Item src/DocsDropdown.jsx
Remove-Item src/ScrollToTop.jsx
Remove-Item src/GoogleSheets.jsx
Remove-Item -Recurse data/
Remove-Item -Recurse pages/
```

### Step 3: Build and Verify
```bash
npm run build
```
Check that no errors appear!

## New Structure At a Glance

```
src/
├── App.jsx                 ← Main app (simplified)
├── main.jsx                ← Entry point (unchanged)
├── components/             ← All UI components
│   ├── shared/             ← Reusable components
│   ├── layout/             ← Page structure
│   └── docs/               ← Documentation components
├── pages/                  ← Full page components
├── data/                   ← Static data (arrays, constants)
├── utils/                  ← Helper functions
└── hooks/                  ← Custom React hooks (future)
```

## Common Tasks

### Adding a New Page

1. Create `src/pages/MyPage.jsx`:
```jsx
import { Helmet } from "react-helmet-async";
import ContentWrapper from '../components/layout/ContentWrapper';

export default function MyPage() {
  return (
    <ContentWrapper>
      <Helmet>
        <title>My Page | Finqual</title>
      </Helmet>
      {/* Your content */}
    </ContentWrapper>
  );
}
```

2. Import in `src/App.jsx`:
```jsx
import MyPage from './pages/MyPage';
```

3. Add route:
```jsx
<Route path="/my-page" element={<MyPage />} />
```

### Creating a Reusable Component

1. Create `src/components/shared/MyButton.jsx`:
```jsx
export default function MyButton({ label, onClick }) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded"
    >
      {label}
    </button>
  );
}
```

2. Use in any page:
```jsx
import MyButton from '../components/shared/MyButton';

// Inside component:
<MyButton label="Click me" onClick={() => alert('Clicked!')} />
```

### Adding Data

1. Create `src/data/myData.js`:
```js
export const MY_DATA = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
];
```

2. Use in page:
```jsx
import { MY_DATA } from '../data/myData';

// Inside component:
MY_DATA.map(item => <div key={item.id}>{item.name}</div>)
```

### Creating a Utility Function

1. Create `src/utils/myUtils.js`:
```js
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};
```

2. Use anywhere:
```jsx
import { formatCurrency } from '../utils/myUtils';

// Inside component:
<p>{formatCurrency(1234.56)}</p>  // $1,234.56
```

## File Organization Rules

### ✅ DO:
- Put reusable UI components in `src/components/shared/`
- Put page-specific components in `src/pages/`
- Put static data in `src/data/` as `.js` files
- Put helper functions in `src/utils/`
- Keep files focused on one responsibility

### ❌ DON'T:
- Put entire pages in `src/components/`
- Mix components and pages
- Put data in component files
- Create nested components deeply
- Import from old deleted files

## Troubleshooting

### "Cannot find module" error
→ Check your import path (use relative `../` paths)

### Build fails after cleanup
→ Make sure you deleted ALL old files and re-run `npm run build`

### Old code still running
→ Clear browser cache (Ctrl+Shift+Delete / Cmd+Shift+Delete)

### "Module not found: CookieConsent"
→ Make sure you updated the import path to:
   `import CookieConsent from './components/shared/CookieConsent';`

## File Checklist

After setup, you should have:

✅ `src/components/shared/` - 4 files
✅ `src/components/layout/` - 3 files
✅ `src/components/docs/` - 3 files
✅ `src/pages/` - 9 files
✅ `src/data/` - 4 files
✅ `src/utils/` - 3 files
✅ Clean `src/App.jsx`
❌ No old files in src/ root
❌ No `data/` folder
❌ No `pages/` folder at root level

## Next Steps

1. ✅ Run `npm run dev` to verify
2. ✅ Clean up old files
3. ✅ Run `npm run build` to confirm
4. ✅ Push to git
5. ✅ Start developing with the new structure!

---

**You're all set!** Happy coding! 🎉
