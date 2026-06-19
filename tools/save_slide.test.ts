/**
 * @spec-handoff
 * @interface saveSlide(html: string, name: string, options?: { dir?: string; open?: boolean }): string
 * @behavior
 *   - Writes the provided HTML content to a file at the path dir/name.html
 *   - The dir option defaults to "slides" when not provided
 *   - Ensures the target directory exists, creating it recursively if missing
 *   - Returns the absolute path of the written file
 *   - Overwrites an existing file if one is already present at the target path
 *   - If name already ends with .html, does not append .html again (no double extension)
 *   - The open option defaults to false; when true it would open the file in a browser (not tested here)
 * @edge-cases
 *   - Throws Error when name is empty or contains only whitespace
 *   - Throws Error when html is empty or contains only whitespace
 *   - Throws Error when name contains a path separator (slash or backslash)
 *   - Throws Error when name contains a parent-directory reference (traversal attempt)
 * @see ./save_slide.ts
 */

import { describe, it, expect, afterEach } from 'vitest';
import { saveSlide } from './save_slide.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';

describe('saveSlide', () => {
  let tempDirs: string[] = [];
  let filesToClean: string[] = [];

  afterEach(() => {
    // Clean up all temp directories created during tests
    tempDirs.forEach((dir) => {
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    });
    tempDirs = [];

    // Clean up individual files created in real slides/ dir
    filesToClean.forEach((file) => {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
    });
    filesToClean = [];
  });

  function getTempDir(): string {
    const dir = path.join(os.tmpdir(), `save-slide-test-${Math.random().toString(36).slice(2)}`);
    tempDirs.push(dir);
    return dir;
  }

  it('should write HTML content to a file and return the file path', () => {
    const dir = getTempDir();
    const html = '<h1>Test Slide</h1>';
    const name = 'test-slide';

    const filePath = saveSlide(html, name, { dir });

    expect(filePath).toBe(path.join(dir, 'test-slide.html'));
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.readFileSync(filePath, 'utf-8')).toBe(html);
  });

  it('should use "slides" as the default directory when dir option is not provided', () => {
    const html = '<h1>Default Dir</h1>';
    const name = `default-test-${Math.random().toString(36).slice(2)}`;

    const filePath = saveSlide(html, name);

    expect(filePath).toBe(path.join(process.cwd(), 'slides', `${name}.html`));
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.readFileSync(filePath, 'utf-8')).toBe(html);
    
    // Mark for cleanup
    filesToClean.push(filePath);
  });

  it('should create the target directory recursively if it does not exist', () => {
    const dir = path.join(getTempDir(), 'nested', 'deeply', 'nested');
    const html = '<h1>Nested</h1>';
    const name = 'nested-slide';

    const filePath = saveSlide(html, name, { dir });

    expect(fs.existsSync(dir)).toBe(true);
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.readFileSync(filePath, 'utf-8')).toBe(html);
  });

  it('should overwrite an existing file at the target path', () => {
    const dir = getTempDir();
    const name = 'overwrite-test';
    const firstHtml = '<h1>First Version</h1>';
    const secondHtml = '<h1>Second Version</h1>';

    saveSlide(firstHtml, name, { dir });
    const filePath = saveSlide(secondHtml, name, { dir });

    expect(fs.readFileSync(filePath, 'utf-8')).toBe(secondHtml);
  });

  it('should not double the .html extension when name already ends with .html', () => {
    const dir = getTempDir();
    const html = '<h1>Extension Test</h1>';
    const name = 'already-has-extension.html';

    const filePath = saveSlide(html, name, { dir });

    expect(filePath).toBe(path.join(dir, 'already-has-extension.html'));
    expect(filePath).not.toContain('.html.html');
    expect(fs.existsSync(filePath)).toBe(true);
  });

  it('should throw an Error when name is empty', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, '')).toThrow(Error);
  });

  it('should throw an Error when name contains only whitespace', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, '   ')).toThrow(Error);
  });

  it('should throw an Error when html is empty', () => {
    const name = 'valid-name';

    expect(() => saveSlide('', name)).toThrow(Error);
  });

  it('should throw an Error when html contains only whitespace', () => {
    const name = 'valid-name';

    expect(() => saveSlide('   \n  \t  ', name)).toThrow(Error);
  });

  it('should throw an Error when name contains a forward slash', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, 'path/traversal')).toThrow(Error);
  });

  it('should throw an Error when name contains a backslash', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, 'path\\traversal')).toThrow(Error);
  });

  it('should throw an Error when name is a parent directory reference', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, '..')).toThrow(Error);
  });

  it('should throw an Error when name contains a parent directory reference', () => {
    const html = '<h1>Valid HTML</h1>';

    expect(() => saveSlide(html, '../escape')).toThrow(Error);
  });

  it('should accept legitimate names with consecutive dots (e.g., slide..v2)', () => {
    const dir = getTempDir();
    const html = '<h1>Version 2</h1>';
    const name = 'slide..v2';

    const filePath = saveSlide(html, name, { dir });

    expect(filePath).toBe(path.join(dir, 'slide..v2.html'));
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.readFileSync(filePath, 'utf-8')).toBe(html);
  });
});
