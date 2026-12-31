import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
const filePath = path.join(dataDir, 'notes.txt');

async function runFileCrud() {
  console.log('--- File System (fs) CRUD Operations ---');

  // Ensure working directory exists
  await fs.mkdir(dataDir, { recursive: true });

  // 1. CREATE
  await fs.writeFile(filePath, 'Line 1: Initial content created with fs.writeFile.\n', 'utf8');
  console.log('[CREATE] Created file:', filePath);

  // 2. READ
  let content = await fs.readFile(filePath, 'utf8');
  console.log('[READ] Initial content:\n' + content.trim());

  // 3. UPDATE (append + replace)
  await fs.appendFile(filePath, 'Line 2: Appended content using fs.appendFile.\n', 'utf8');
  content = await fs.readFile(filePath, 'utf8');
  const updatedContent = content.replace('Initial content', 'Updated content');
  await fs.writeFile(filePath, updatedContent, 'utf8');

  const finalContent = await fs.readFile(filePath, 'utf8');
  console.log('[UPDATE] Updated content:\n' + finalContent.trim());

  // 4. DELETE
  await fs.unlink(filePath);
  console.log('[DELETE] Deleted file:', filePath);

  // Clean up empty temporary directory
  await fs.rmdir(dataDir);
  console.log('[CLEANUP] Removed temporary data directory.');
}

runFileCrud().catch((err) => {
  console.error('FS CRUD failed:', err);
  process.exitCode = 1;
});
