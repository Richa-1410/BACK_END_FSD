import { EventEmitter } from 'events';

/**
 * Minimal DOM-like Element simulator backed by Node's EventEmitter.
 * Supports addEventListener, removeEventListener, dispatchEvent, and bubbling.
 */
class DOMElement {
  constructor(tagName, id) {
    this.tagName = tagName;
    this.id = id;
    this.parent = null;
    this._emitter = new EventEmitter();
  }

  appendChild(child) {
    child.parent = this;
  }

  addEventListener(eventType, handler) {
    this._emitter.on(eventType, handler);
  }

  removeEventListener(eventType, handler) {
    this._emitter.off(eventType, handler);
  }

  dispatchEvent(event) {
    if (!event.target) {
      event.target = this;
    }
    event.currentTarget = this;

    this._emitter.emit(event.type, event);

    if (event.bubbles && !event.propagationStopped && this.parent) {
      this.parent.dispatchEvent(event);
    }
  }
}

function createDOMEvent(type, detail = {}, bubbles = true) {
  return {
    type,
    detail,
    bubbles,
    target: null,
    currentTarget: null,
    propagationStopped: false,
    stopPropagation() {
      this.propagationStopped = true;
    }
  };
}

console.log('--- DOM-like Event Handling Simulation ---');

const form = new DOMElement('form', 'studentForm');
const submitBtn = new DOMElement('button', 'submitBtn');
form.appendChild(submitBtn);

form.addEventListener('click', (e) => {
  console.log(
    `[Bubble -> #${e.currentTarget.id}] Caught '${e.type}' originating from #${e.target.id}`
  );
});

const onButtonClick = (e) => {
  console.log(
    `[Target -> #${e.currentTarget.id}] Button clicked by ${e.detail.user}`
  );
};

submitBtn.addEventListener('click', onButtonClick);
submitBtn.dispatchEvent(createDOMEvent('click', { user: 'Richa' }));

// Remove listener and dispatch an event with stopped propagation
submitBtn.removeEventListener('click', onButtonClick);
submitBtn.addEventListener('click', (e) => {
  console.log(`[Target -> #${e.currentTarget.id}] Stopping propagation now.`);
  e.stopPropagation();
});

submitBtn.dispatchEvent(createDOMEvent('click', { user: 'Richa' }));
