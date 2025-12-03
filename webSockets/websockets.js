const websocket = require('ws');
const server = new websocket.Server({port:8080 })

server.on('connection',(socket)=>{
    console.log('New client connected', socket.id);

    socket.on('message',(event)=>{
        console.log('Message received from client:', event.toString());
    })
    socket.on('disconnect',()=>{
        console.log('Client disconnected', socket.id);
    })

    
})