import http from "http";

const server = http.createServer((req, res) => {
  res.write("<h1>hello</h1>");
  res.end();
});

const port = 5000;

server.listen(port, (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(`server running on port ${port}`);
});
