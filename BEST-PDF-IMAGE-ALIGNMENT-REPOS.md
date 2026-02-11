# Best GitHub Repositories for Perfect PDF Image Alignment

## 🏆 Top Recommendation: Paged.js

### Repository: [pagedjs/pagedjs](https://github.com/pagedjs/pagedjs)
- **Stars:** 1.2k+
- **Language:** JavaScript
- **Why it's best:** Implements W3C CSS Paged Media standards, excellent CSS `@page` support
- **Key Features:**
  - Full support for `@page { size: landscape; }`
  - Bleed support for full-page images
  - Proper margin handling
  - Standards-compliant CSS rendering

**Installation:**
```bash
npm install pagedjs
```

**Example Usage:**
```javascript
import { preview, print } from 'pagedjs';

// Preview in browser
await preview(document, [], document.body);

// Generate PDF
await print(document, [], document.body);
```

**CSS Example for Full-Page Landscape Image:**
```css
@page landscape-image {
  size: A4 landscape;
  margin: 0;
  bleed: 0;
}

.evidence-landscape {
  page: landscape-image;
  width: 100%;
  height: 100%;
}

.evidence-landscape img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

---

## 📚 Example Repository: [RolandDreger/pagedjs-example](https://github.com/RolandDreger/pagedjs-example)
- **Purpose:** Practical examples of paged.js with CSS @page rules
- **Includes:** CSS, fonts, images, JavaScript examples
- **Use for:** Learning how to implement full-page bleed and landscape pages

---

## 🔧 Puppeteer/Playwright Solutions

### Repository: [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer)
- **Known Issues:** Landscape pages don't always work correctly
- **Workarounds:**
  1. Use `preferCSSPageSize: true` with explicit `@page` rules
  2. Add buffer pixels to dimensions (add 1-20px to height)
  3. Use explicit `format: 'A4'` with `landscape: true` in PDF options

**Improved Puppeteer Code:**
```javascript
await page.pdf({
  path: 'output.pdf',
  format: 'A4',
  landscape: true,  // Explicit landscape
  printBackground: true,
  preferCSSPageSize: false,  // Use explicit format instead
  margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
});
```

---

## 🎯 Best Practices for Image Alignment

### 1. Full-Page Bleed Images

**CSS:**
```css
@page {
  size: A4 landscape;
  margin: 0;
  bleed: 3mm;  /* For print bleed */
}

.full-page-image {
  page-break-before: always;
  page-break-after: always;
  width: 297mm;  /* A4 landscape width */
  height: 210mm;  /* A4 landscape height */
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.full-page-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;  /* Fill entire page, crop if needed */
  object-position: center center;
}
```

### 2. Using Paged.js for Better Results

**Install:**
```bash
npm install pagedjs
```

**Implementation:**
```javascript
const { preview, print } = require('pagedjs');

// In your generate function
async function generateWithPagedJS(htmlContent) {
  // Create a temporary document
  const iframe = document.createElement('iframe');
  document.body.appendChild(iframe);
  iframe.contentDocument.write(htmlContent);
  
  // Use paged.js to render
  await preview(iframe.contentDocument, [], iframe.contentDocument.body);
  
  // Generate PDF
  await print(iframe.contentDocument, [], iframe.contentDocument.body);
}
```

---

## 🔍 Alternative Solutions

### 1. **Prince XML** (Commercial, but excellent)
- Best CSS @page support
- Commercial license required
- Website: https://www.princexml.com/

### 2. **WeasyPrint** (Python-based)
- Good CSS support
- Repository: https://github.com/Kozea/WeasyPrint
- Can be used via Node.js wrapper

### 3. **Playwright** (Current choice - improved)
- Better than Puppeteer for CSS
- Already installed in your project
- Use with explicit landscape format

---

## 💡 Recommended Solution for Your Project

### Option 1: Switch to Paged.js (Best CSS Support)
```bash
npm install pagedjs
```

Create `dossier-generation/generate-pagedjs.js`:
```javascript
const pagedjs = require('pagedjs');
const fs = require('fs');
const path = require('path');

async function generateWithPagedJS() {
  const htmlFile = path.join(__dirname, 'Gerichtsdossier-Power-Dossier.html');
  const htmlContent = fs.readFileSync(htmlFile, 'utf8');
  
  // Use paged.js CLI or browser API
  // (Implementation depends on paged.js API)
}
```

### Option 2: Improve Current Playwright Setup

Update `dossier-generation/generate-playwright.js`:
```javascript
await page.pdf({
  path: config.pdfFile,
  format: 'A4',
  landscape: true,  // Force landscape for landscape pages
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
});
```

### Option 3: Use Explicit Page Sizes

For landscape images, generate separate PDFs:
```javascript
// Generate landscape page separately
await page.pdf({
  path: 'landscape-page.pdf',
  width: '297mm',
  height: '210mm',
  printBackground: true,
  margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
});
```

---

## 📖 Learning Resources

1. **Paged.js Documentation:** https://pagedjs.org/documentation/
2. **CSS Paged Media Spec:** https://www.w3.org/TR/css-page-3/
3. **Puppeteer PDF Guide:** https://github.com/puppeteer/puppeteer/blob/main/docs/guides/pdf-generation.md

---

## 🎯 Quick Fix for Your Current Issue

Add this to your CSS for landscape images:

```css
@page landscape-full {
  size: 297mm 210mm;  /* Explicit A4 landscape dimensions */
  margin: 0 !important;
}

.evidence-landscape {
  page: landscape-full !important;
  width: 297mm !important;
  height: 210mm !important;
  margin: 0 !important;
  padding: 0 !important;
}

.evidence-landscape img {
  width: 297mm !important;
  height: 210mm !important;
  object-fit: cover !important;
  object-position: center !important;
}
```

And in Playwright, use explicit format:
```javascript
await page.pdf({
  format: 'A4',
  landscape: true,  // When landscape page detected
  preferCSSPageSize: false,  // Use explicit format
});
```
