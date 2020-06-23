const express = require('express')

const server = express()

server.use(express.static(__dirname + '/game'));

const port = process.env.PORT ? process.env.PORT : 3000

server.listen(port, "0.0.0.0", () => {
    console.log('🚀 Server ready.')
})