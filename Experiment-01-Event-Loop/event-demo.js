
const EventEmitter = require('events');

// Create an EventEmitter object
const myEmitter = new EventEmitter();

// Register greet event
myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
myEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Emit custom events
myEmitter.emit('greet', 'Student');
myEmitter.emit('exit', 0);

// Create another EventEmitter for DOM-like button
const button = new EventEmitter();

// Register two click listeners
button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Emit click event
button.emit('click');

// Visualize Node.js Event Loop
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
