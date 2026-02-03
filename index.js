import http from "http";
import file from "fs/promises";
import path from "path";
import url from "url";

const hostname = "localhost";
const port = process.env.PORT;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const server = http.createServer(function (req, res) {
  const { method, url } = req;
  // отправляем запросы с постмана и смотрим что получилось
  console.log({ method: req.method, url: req.url });

  // пробуем разные варианты и смотрим что будет в браузере
  //   res.writeHead(200, { "Content-Type": "text/html" });
  //   res.end("<h1>Not found</h1>");

  //   res.writeHead(200, { "Content-Type": "text/plain" });
  //   res.end("<h1>Not found</h1>");

  //   res.writeHead(404, { "Content-Type": "application/json" });
  //   res.end("{ someValue: 1}");

  const webSitePath = path.join(__dirname, "public", "home.html");

  const data = file.readFile(webSitePath).then((data) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
