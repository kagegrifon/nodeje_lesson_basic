const http = require("http");

const hostname = "localhost";
const port = process.env.PORT;

const server = http.createServer(function (req, res) {
  const { method, url } = req;
  // отправляем запросы с постмана и смотрим что получилось
  console.log({ method: req.method, url: req.url });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
