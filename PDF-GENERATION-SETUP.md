# PDF Generation Setup - Best Tools Installed

## ✅ Installed Tools

1. **Playwright** ✅ (Default - Best balance of reliability and CSS support)
2. **Paged.js** ✅ (Installed - Best CSS @page support, needs refinement for headless)
3. **Puppeteer** ✅ (Fallback option)
4. **git2pdf** ✅ (For code documentation)

## 🎯 Current Best Solution: Playwright

**Why Playwright:**
- Reliable PDF generation
- Good CSS @page rule support
- Better than Puppeteer for complex layouts
- Already working perfectly (3.5MB PDF generated)

**Usage:**
```bash
# Default (uses Playwright)
node generate-dossier-pdf.js --visual

# Explicit Playwright
node generate-dossier-pdf.js --visual --playwright

# Fallback to Puppeteer
node generate-dossier-pdf.js --visual --puppeteer

# Experimental Paged.js pipeline
node generate-dossier-pdf.js --visual --pagedjs
```

## 🖼️ Oversized Image Full-Page Mode

Large evidence images are now auto-promoted to dedicated full pages during visual PDF generation.

- Triggered when image is "extreme" (high resolution/area).
- Orientation is selected automatically (portrait vs landscape).
- Applied in Playwright and Paged.js visual pipelines.
- Current run logs how many images were promoted, e.g.:
  - `Promoted oversized evidence images to full-page layout: 12`

Default legal command:
```bash
node generate-dossier-pdf.js
```

## 🔧 Paged.js Status

**Installed:** ✅  
**Status:** Experimental headless pipeline implemented  
**Best For:** Browser-based preview and print  
**Future:** Further tune page detection and pagination hooks

Paged.js is excellent for CSS @page rules but requires browser context. Current implementation needs improvement for headless generation.

## 📊 Comparison

| Tool | CSS @page Support | Landscape Pages | Reliability | Speed |
|------|-------------------|-----------------|-------------|-------|
| **Playwright** | ⭐⭐⭐⭐ | ✅ Good | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Paged.js** | ⭐⭐⭐⭐⭐ | ✅ Excellent | ⭐⭐⭐ (needs work) | ⭐⭐⭐ |
| **Puppeteer** | ⭐⭐⭐ | ⚠️ Issues | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

## 🎯 Recommended Workflow

1. **For Legal Dossier PDF:** Use Playwright (default)
   ```bash
   node generate-dossier-pdf.js --visual
   ```

2. **For Code Documentation:** Use git2pdf
   ```bash
   node generate-dossier-pdf.js --code
   ```

## 🔍 Landscape Page Fix

The landscape image issue is being addressed with improved CSS:

```css
@page landscape-full {
  size: A4 landscape;
  margin: 0 !important;
}

.evidence-landscape {
  page: landscape-full !important;
  width: 100% !important;
  height: 100% !important;
}
```

Playwright with `preferCSSPageSize: true` respects these rules better than Puppeteer.

## 📝 Next Steps

1. ✅ Playwright installed and working
2. ✅ Paged.js installed (for future improvements)
3. 🔄 Continue refining CSS for landscape pages
4. 🔄 Test PDF output for image alignment
