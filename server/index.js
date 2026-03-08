const express = require('express');
const socketio = require('socket.io');
const http = require('http');

const PORT = process.env.PORT || 5001

const router = require('./router')

const app = express();

const server = http.createServer(app);
const io = socketio(server);

//.on method runs when we have a client connection on our io instance and also for client disconnection

io.on('connection', (socket)=>{
    //socket that is going to be connected as a client side socket
    console.log("We have a new connection");

    socket.on('disconnect',()=>{
        console.log('user has left');
    })
})

app.use(router);

server.listen(PORT, ()=> console.log(`server has started on ${PORT}`));