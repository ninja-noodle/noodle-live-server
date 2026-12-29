const http = require("http");
const fs = require("fs");

server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end();
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
})
