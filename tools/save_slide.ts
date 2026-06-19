import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

/**
 * Writes HTML content to a file in the specified directory.
 *
 * @param html - The HTML content to write
 * @param name - The filename (without directory path); .html extension is optional
 * @param options - Optional configuration
 * @param options.dir - Target directory (defaults to "slides")
 * @param options.open - Whether to open the file in the default browser (defaults to false)
 * @returns The absolute path of the written file
 * @throws {Error} When name or html is empty/whitespace, or when name contains path separators or parent-directory references
 */
export function saveSlide(
  html: string,
  name: string,
  options?: { dir?: string; open?: boolean }
): string {
  // Validate HTML content
  if (html.trim().length === 0) {
    throw new Error('html cannot be empty or whitespace');
  }

  // Validate and sanitize name
  const trimmedName = name.trim();
  if (!trimmedName) {
    throw new Error('name cannot be empty or whitespace');
  }

  // Reject path separators
  if (trimmedName.includes('/') || trimmedName.includes('\\')) {
    throw new Error('name cannot contain path separators');
  }

  // Reject exact parent-directory references (but allow names like 'slide..v2')
  if (trimmedName === '..' || trimmedName === '.') {
    throw new Error('name cannot be a parent-directory reference');
  }

  // Additional safety: ensure basename matches the input (no hidden path tricks)
  if (basename(trimmedName) !== trimmedName) {
    throw new Error('name must be a bare filename');
  }

  // Strip .html extension if already present (case-insensitive)
  const baseName = trimmedName.toLowerCase().endsWith('.html')
    ? trimmedName.slice(0, -5)
    : trimmedName;

  // Determine target directory (dir is trusted caller input, not traversal-guarded)
  const targetDir = options?.dir ?? 'slides';
  const absoluteDir = resolve(targetDir);

  // Ensure directory exists
  mkdirSync(absoluteDir, { recursive: true });

  // Write the file
  const fileName = `${baseName}.html`;
  const filePath = join(absoluteDir, fileName);
  writeFileSync(filePath, html, 'utf-8');

  // Open in browser if requested
  if (options?.open) {
    openInBrowser(filePath);
  }

  return filePath;
}

/**
 * Opens a file in the default browser (non-blocking).
 */
function openInBrowser(filePath: string): void {
  const platform = process.platform;
  let command: string;
  let args: string[];

  if (platform === 'darwin') {
    command = 'open';
    args = [filePath];
  } else if (platform === 'win32') {
    command = 'cmd';
    args = ['/c', 'start', '', filePath]; // Empty title arg for paths with spaces
  } else {
    command = 'xdg-open';
    args = [filePath];
  }

  const child = spawn(command, args, {
    detached: true,
    stdio: 'ignore',
  });
  
  // Best-effort: browser-open is non-critical, ignore spawn errors
  child.on('error', () => {});
  child.unref();
}

// CLI entry point (only when executed directly)
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [name, htmlFile] = process.argv.slice(2);
  if (!name) {
    console.error('Usage: save-slide <name> [htmlFile]   (HTML via file arg, or stdin if omitted)');
    process.exit(1);
  }
  const html = htmlFile ? readFileSync(htmlFile, 'utf8') : readFileSync(0, 'utf8');
  const out = saveSlide(html, name);
  console.log(`Saved ${out}`);
}
