// Frontend code for SocketIO real-time connection

const socket = io('http://localhost:3000');

// Listen for messages from the server
socket.on('message', (data) => {
    console.log('Message from server:', data);
});

// Function to send a message to the server
const sendMessage = (message) => {
    socket.emit('message', message);
};

// Example usage: sending a message after 5 seconds
setTimeout(() => {
    sendMessage('Hello Server!');
}, 5000);
