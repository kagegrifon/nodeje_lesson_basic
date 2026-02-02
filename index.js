const http = require("http");

const hostname = "localhost";
const port = process.env.PORT;

const server = http.createServer(function (req, res) {});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
