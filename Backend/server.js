const express = require("express")
const http = require("http")
const { Server } = require("socket.io")
const cors = require("cors")

const app = express()
app.use(cors())

const server = http.createServer(app)

const io = new Server(server, {
    cors: { origin: "*" }
})

io.on("connection", (socket) => {

    console.log("User connected")

    socket.on("join-room", (roomId) => {
        socket.join(roomId)
        console.log("User joined room:", roomId)
    })

    socket.on("code-change", ({ roomId, code }) => {
        socket.to(roomId).emit("code-update", code)
    })

})

server.listen(5000, () => {
    console.log("Server running on port 5000")
})