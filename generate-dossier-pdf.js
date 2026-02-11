#!/usr/bin/env node
// Generates a visual legal dossier PDF by default.
// Use --visual for rendered dossier output (Playwright default, Puppeteer fallback).
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const rootDir = __dirname;
const defaults = {
  source: path.join(rootDir, 'dossier-generation'),
  output: path.join(rootDir, 'Dossier-Generation-Code-Documentation.pdf'),
  mode: 'visual',
  visualEngine: 'playwright', // Default to Playwright (reliable, good CSS support)
  providedSource: false,
  providedOutput: false,
  extraGit2PdfArgs: [],
  strict: false,
};

function toAbsolutePath(candidate) {
  if (path.isAbsolute(candidate)) {
    return candidate;
  }
  return path.resolve(rootDir, candidate);
}

function printHelp() {
  console.log(`
Usage:
  node generate-dossier-pdf.js [options]

Options:
  --code                     Generate code documentation PDF with git2pdf
  --visual                   Use rendered visual PDF generator (Playwright default)
  --playwright               With --visual, force Playwright engine
  --puppeteer                With --visual, use Puppeteer engine instead
  --pagedjs                  With --visual, use Paged.js experimental engine
  --source <path>            Source folder/file for git2pdf (default: ./dossier-generation)
  --output <file>            Output PDF path (default: ./Dossier-Generation-Code-Documentation.pdf)
  --strict                   Fail when git2pdf reports plain-text fallbacks
  --                         Pass remaining arguments directly to git2pdf
  --help                     Show this help

Examples:
  node generate-dossier-pdf.js
  node generate-dossier-pdf.js --code
  node generate-dossier-pdf.js --code --strict
  node generate-dossier-pdf.js --code -- --remove-empty --remove-comments
  node generate-dossier-pdf.js --code --source ./dossier-generation/html --output ./HTML-Partials.pdf
  node generate-dossier-pdf.js --visual
  node generate-dossier-pdf.js --visual --playwright
  node generate-dossier-pdf.js --visual --puppeteer
  node generate-dossier-pdf.js --visual --pagedjs
`);
}

function parseArgs(argv) {
  const options = { ...defaults };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      options.help = true;
      continue;
    }
    if (arg === '--visual') {
      options.mode = 'visual';
      continue;
    }
    if (arg === '--code') {
      options.mode = 'code';
      continue;
    }
    if (arg === '--puppeteer') {
      options.visualEngine = 'puppeteer';
      continue;
    }
    if (arg === '--playwright') {
      options.visualEngine = 'playwright';
      continue;
    }
    if (arg === '--pagedjs') {
      options.visualEngine = 'pagedjs';
      continue;
    }
    if (arg === '--strict') {
      options.strict = true;
      continue;
    }
    if (arg === '--') {
      options.extraGit2PdfArgs.push(...argv.slice(i + 1));
      break;
    }
    if (arg === '--source' || arg === '-s') {
      const next = argv[i + 1];
      if (!next) {
        throw new Error('Missing value for --source');
      }
      options.source = toAbsolutePath(next);
      options.providedSource = true;
      i += 1;
      continue;
    }
    if (arg === '--output' || arg === '-o') {
      const next = argv[i + 1];
      if (!next) {
        throw new Error('Missing value for --output');
      }
      options.output = toAbsolutePath(next);
      options.providedOutput = true;
      i += 1;
      continue;
    }
    options.extraGit2PdfArgs.push(arg);
  }
  return options;
}

function ensureSourceExists(sourcePath) {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Source path does not exist: ${sourcePath}`);
  }
}

function runGit2Pdf(options) {
  ensureSourceExists(options.source);

  const outputDir = path.dirname(options.output);
  fs.mkdirSync(outputDir, { recursive: true });

  const git2pdfArgs = [
    '-l',
    options.source,
    '-o',
    options.output,
    '--line-numbers',
    '--highlighting',
    '--page-numbers',
    '--non-interactive',
    '--tab-width',
    '2',
    '--line-spacing',
    '4',
    '--code-font',
    'Courier',
    ...options.extraGit2PdfArgs,
  ];

  console.log('Generating code documentation PDF with git2pdf...');
  console.log(`Source: ${options.source}`);
  console.log(`Output: ${options.output}`);

  const localCliPath = path.join(rootDir, 'node_modules', 'git2pdf', 'dist', 'index.js');
  const hasLocalCli = fs.existsSync(localCliPath);
  const command = hasLocalCli ? process.execPath : (process.platform === 'win32' ? 'npx.cmd' : 'npx');
  const args = hasLocalCli ? [localCliPath, ...git2pdfArgs] : ['git2pdf', ...git2pdfArgs];

  const result = spawnSync(command, args, {
    cwd: rootDir,
    encoding: 'utf8',
  });

  if (result.stdout) {
    process.stdout.write(result.stdout);
  }
  if (result.stderr) {
    process.stderr.write(result.stderr);
  }

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }

  const combinedOutput = `${result.stdout || ''}\n${result.stderr || ''}`;
  const processedMatch = combinedOutput.match(/PDF created with (\d+) files processed\./);
  const fallbackMatches = combinedOutput.match(/Plain text fallback at /g) || [];
  const processedCount = processedMatch ? Number(processedMatch[1]) : null;

  if (processedCount === 0) {
    throw new Error('git2pdf reported 0 processed files.');
  }
  if (processedCount !== null) {
    console.log(`git2pdf processed files: ${processedCount}`);
  } else {
    console.warn('Could not confirm processed file count from git2pdf output.');
  }
  if (fallbackMatches.length > 0) {
    const message = `git2pdf plain-text fallbacks: ${fallbackMatches.length}`;
    if (options.strict) {
      throw new Error(`${message} (strict mode enabled).`);
    }
    console.warn(message);
  }

  if (!fs.existsSync(options.output)) {
    throw new Error(`git2pdf completed but output file was not found: ${options.output}`);
  }

  const stat = fs.statSync(options.output);
  if (stat.size === 0) {
    throw new Error(`Output PDF is empty: ${options.output}`);
  }

  console.log(`PDF created: ${options.output} (${stat.size} bytes)`);
}

function runVisualGenerator(options) {
  if (options.visualEngine === 'puppeteer') {
    console.log('Running visual dossier PDF generation (Puppeteer mode)...');
    require('./dossier-generation/run.js');
  } else if (options.visualEngine === 'playwright') {
    console.log('Running visual dossier PDF generation (Playwright mode)...');
    require('./dossier-generation/run-playwright.js');
  } else {
    console.log('Running visual dossier PDF generation (Paged.js mode - experimental)...');
    require('./dossier-generation/run-pagedjs.js');
  }
}

function main() {
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    return;
  }

  if (options.mode === 'visual') {
    if (options.strict || options.providedSource || options.providedOutput || options.extraGit2PdfArgs.length > 0) {
      throw new Error('--source/--output/--strict/extra git2pdf args are only valid with --code.');
    }
    runVisualGenerator(options);
    return;
  }

  if (options.visualEngine === 'puppeteer') {
    throw new Error('--puppeteer can only be used together with --visual');
  }

  runGit2Pdf(options);
}

try {
  main();
} catch (error) {
  console.error(error.message || error);
  process.exit(1);
}
