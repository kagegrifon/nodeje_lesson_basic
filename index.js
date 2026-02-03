import http from "http";
import file from "fs/promises";
import path from "path";
import url from "url";

const hostname = "localhost";
const port = process.env.PORT;
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const server = http.createServer(async function (req, res) {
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
  try {
    if (method !== "GET") {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Unsupported method");
      console.error("Method is not allowed");
      return;
    }

    let webSitePath;

    if (url === "/") {
      webSitePath = path.join(__dirname, "public", "home.html");
    } else if (url === "/about") {
      webSitePath = path.join(__dirname, "public", "about.html");
    }

    if (!webSitePath) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not found page");
      console.error("Not found url path");
      return;
    }

    const data = await file.readFile(webSitePath);
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  } catch (e) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Server error");
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
