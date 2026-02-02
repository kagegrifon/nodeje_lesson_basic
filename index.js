const http = require("http");

const hostname = "localhost";
const port = 1234;

const server = http.createServer(function (req, res) {});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
