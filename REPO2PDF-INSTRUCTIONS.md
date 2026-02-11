# Instructions for Converting Project to PDF using repo2pdf

## Goal
Convert source code to PDF documentation using `git2pdf`.

## Primary Commands (This Project)

```bash
cd c:\settelment

# Legal dossier (visual PDF, Playwright default)
node generate-dossier-pdf.js

# Code documentation PDF (git2pdf)
npm run pdf:code

# Strict code-doc quality mode (fails on git2pdf plain-text fallback warnings)
npm run pdf:code:strict

# Explicit legal mode alias
npm run pdf:legal
```

Code-doc output:
- `c:\settelment\Dossier-Generation-Code-Documentation.pdf`

Legal dossier output:
- `c:\settelment\Gerichtsdossier-Power-Dossier.pdf`

## Code-Doc Wrapper Commands

```bash
cd c:\settelment

# Equivalent node command for code-doc mode
node generate-dossier-pdf.js --code

# npm script
npm run pdf:code

# strict mode
npm run pdf:code:strict
```

## Direct git2pdf Commands

```bash
cd c:\settelment

# dossier-generation folder
npx git2pdf -l ./dossier-generation -o Dossier-Generation-Code-Documentation.pdf --line-numbers --highlighting --page-numbers --non-interactive

# entire project
npx git2pdf -l . -o Settlement-Project-Code-Documentation.pdf --line-numbers --highlighting --page-numbers --non-interactive

# specific folder
npx git2pdf -l ./dossier-generation/html -o HTML-Partials.pdf --line-numbers --highlighting --non-interactive
```

## Available Wrapper Options

```bash
node generate-dossier-pdf.js --code --source ./dossier-generation/html --output ./HTML-Partials.pdf
node generate-dossier-pdf.js --code --strict
node generate-dossier-pdf.js --visual
node generate-dossier-pdf.js --visual --puppeteer
```

## Windows Launcher Scripts

```cmd
cd c:\settelment
generate-legal-pdf.cmd
convert-to-pdf.cmd
convert-all-to-pdf.cmd
```

## Important Notes

`git2pdf` is for code documentation only:
- `.js`, `.html`, `.css` are exported as source code text
- no rendered HTML layout
- no embedded page rendering of images/CSS effects
- no landscape/page-style behavior from print CSS

For rendered visual dossier output, use:

```bash
node generate-dossier-pdf.js --visual
```

Playwright is the default visual engine. To force Puppeteer fallback:

```bash
node generate-dossier-pdf.js --visual --puppeteer
```
