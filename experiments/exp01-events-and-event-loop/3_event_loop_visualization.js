import fs from 'fs';
import { fileURLToPath } from 'url';

const currentFile = fileURLToPath(import.meta.url);

console.log('--- Node.js Event Loop Visualization ---');
console.log('1. [Sync] Script start');

setTimeout(() => {
  console.log('6. [Timers Phase] setTimeout(..., 0) callback');
}, 0);

setImmediate(() => {
  console.log('7. [Check Phase] setImmediate callback (top-level)');
});

Promise.resolve().then(() => {
  console.log('5. [Microtask Queue] Promise.then callback');
});

process.nextTick(() => {
  console.log('3. [nextTick Queue] process.nextTick callback #1');
  process.nextTick(() => {
    console.log('4. [nextTick Queue] nested process.nextTick callback #2');
  });
});

// Inside an I/O callback, setImmediate always executes before setTimeout(0)
fs.readFile(currentFile, () => {
  console.log('8. [Poll Phase] fs.readFile I/O callback');

  setTimeout(() => {
    console.log('11. [Timers Phase inside I/O] setTimeout(..., 0)');
  }, 0);

  setImmediate(() => {
    console.log('10. [Check Phase inside I/O] setImmediate runs before setTimeout');
  });

  process.nextTick(() => {
    console.log('9. [nextTick inside I/O] process.nextTick runs immediately after I/O callback');
  });
});

console.log('2. [Sync] Script end');
