const http = require('http');
const os = require('os');
const path = require('path');
const EventEmitter = require('events');

// Create event emitter
const eventEmitter = new EventEmitter();

// Custom event
eventEmitter.on('welcome', () => {
    console.log("Custom Event Triggered: Server Request Received");
});

// Create server
const server = http.createServer((req, res) => {

    // Trigger event
    eventEmitter.emit('welcome');

    // Response header
    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Response content
    res.write(`
        <h1>Custom Node.js Server</h1>
        <h2>OS Module</h2>
        <p>Platform: ${os.platform()}</p>
        <p>CPU Architecture: ${os.arch()}</p>
        <p>Total Memory: ${os.totalmem()}</p>

        <h2>Path Module</h2>
        <p>Current Directory: ${__dirname}</p>
        <p>File Name: ${path.basename(__filename)}</p>
        <p>Extension: ${path.extname(__filename)}</p>

        <h2>Event Module</h2>
        <p>Custom event executed successfully.</p>
    `);

    res.end();
});

// Start server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
