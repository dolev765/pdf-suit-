# PDF Suite - Legal Dossier Generator

A powerful PDF generation system for creating legal dossiers with automatic image processing, full-page layouts, and professional formatting.

## Features

- **HTML to PDF Generation**: Convert HTML documents to high-quality PDFs using Playwright
- **Image Processing**: Automatic rotation, resizing, and stretching of images to A4 dimensions
- **Full-Page Layouts**: Support for portrait and landscape full-page images
- **Code Documentation**: Generate code documentation PDFs using git2pdf
- **Modular Architecture**: Split into easy-to-modify components

## Installation

```bash
npm install
```

## Usage

### Generate Legal Dossier PDF (Visual)

```bash
# Default (uses Playwright)
node generate-dossier-pdf.js --visual

# Explicit engine selection
node generate-dossier-pdf.js --visual --playwright
node generate-dossier-pdf.js --visual --puppeteer
```

### Generate Code Documentation PDF

```bash
node generate-dossier-pdf.js --code
```

### Process Images

```bash
# Process all landscape images to portrait A4
node dossier-generation/process-all-images.js

# Process a single image
node dossier-generation/process-single-image.js input.png output.png
```

## Project Structure

```
.
├── dossier-generation/     # PDF generation modules
│   ├── html/               # HTML partials
│   ├── config.js           # Configuration
│   ├── generate.js         # Puppeteer generator
│   ├── generate-playwright.js  # Playwright generator
│   ├── generate-pagedjs.js # Paged.js generator
│   ├── build.js            # HTML assembler
│   └── run.js              # Entry point
├── images/                 # Source images
│   └── processed/          # Processed images (generated)
├── generate-dossier-pdf.js  # Main CLI script
└── README.md
```

## Tools Used

- **Playwright**: Primary PDF generation engine (best CSS @page support)
- **Puppeteer**: Fallback PDF generation engine
- **Paged.js**: Advanced CSS @page support (experimental)
- **Sharp**: Image processing (rotate, resize, stretch)
- **git2pdf**: Code documentation generation

## Image Processing

Images are automatically processed to fill A4 pages:
- Landscape images → Rotated 90° → Portrait A4 (210mm × 297mm)
- Stretched to exact dimensions using `object-fit: fill`
- Full-page bleed with zero margins

## License

[Add your license here]

## Author

Dolev Tenenboim
