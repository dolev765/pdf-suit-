# Instructions: Convert Dossier-Generation to PDF using git2pdf

## Task
Convert the `dossier-generation` folder to PDF using git2pdf (the stronger/faster tool).

## What git2pdf Does
- Converts all code files (.js, .html, .css, etc.) to PDF
- Adds syntax highlighting and line numbers
- Processes files very quickly (can handle 40,000+ files)
- Creates a structured PDF document

## Important Note
⚠️ **git2pdf converts CODE as text, not rendered HTML**
- HTML files will appear as source code, not rendered pages
- Images will NOT be included
- CSS styling will NOT be rendered
- Landscape pages will NOT work

This is for CODE DOCUMENTATION, not visual PDF generation.

## Commands to Run

### Step 1: Navigate to project
```powershell
cd c:\settelment
```

### Step 2: Convert dossier-generation folder to PDF (recommended wrapper)
```powershell
node generate-dossier-pdf.js --code
```

### Step 3: Verify output exists
```powershell
Get-Item "Dossier-Generation-Code-Documentation.pdf"
```

### Alternative: Direct git2pdf command
```powershell
npx git2pdf -l ./dossier-generation -o Dossier-Generation-Code-Documentation.pdf --line-numbers --highlighting --page-numbers --non-interactive
```

### Alternative: Use the script
```powershell
.\convert-to-pdf.ps1
```

### Alternative (cmd, no PowerShell required)
```cmd
convert-to-pdf.cmd
```

## Expected Output
- File: `Dossier-Generation-Code-Documentation.pdf`
- Contains: All code files from dossier-generation folder
- Format: Code with syntax highlighting and line numbers
- Location: `c:\settelment\Dossier-Generation-Code-Documentation.pdf`

## What Will Be Included
- `config.js` - Configuration code
- `generate.js` - PDF generation code  
- `run.js` - Entry point code
- `wait-for-images.js` - Image waiting code
- `build.js` - HTML assembly code
- `html/*.html` - HTML partials (as source code)
- All other code files in the folder

## Verification
After running, check that the PDF file exists:
```powershell
Get-Item "Dossier-Generation-Code-Documentation.pdf"
```

## If You Need Visual HTML PDF
For the actual rendered HTML dossier with images and landscape pages, you still need to use:
```powershell
node generate-dossier-pdf.js --visual
```
(Default visual engine: Playwright. For Puppeteer fallback: `node generate-dossier-pdf.js --visual --puppeteer`)

## Strict Quality Mode
Use strict mode to fail generation if git2pdf reports plain-text fallback warnings:
```powershell
node generate-dossier-pdf.js --code --strict
```
