import { EventEmitter } from 'events';

/**
 * Custom EventEmitter supporting "greet" and "exit" events.
 */
class CustomAppEmitter extends EventEmitter {
  greet(name = 'Student') {
    this.emit('greet', { name, timestamp: new Date().toISOString() });
  }

  shutdown(code = 0) {
    this.emit('exit', { code, message: 'Cleaning up resources before exit...' });
  }
}

const appEmitter = new CustomAppEmitter();

// Register listeners for "greet"
appEmitter.on('greet', ({ name, timestamp }) => {
  console.log(`[greet] Hello, ${name}! (triggered at ${timestamp})`);
});

// One-time welcome listener
appEmitter.once('greet', () => {
  console.log('[greet:once] Welcome to FSD Workshop-I (25VA351)!');
});

// Register listener for "exit"
appEmitter.on('exit', ({ code, message }) => {
  console.log(`[exit] ${message} Exit code: ${code}`);
});

console.log('--- Custom EventEmitter Demo ---');
appEmitter.greet('Richa');
appEmitter.greet('Developer');
appEmitter.shutdown(0);
