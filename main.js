import http from 'http'

const PORT = 3000;

http.createServer((req, res) => {
  res.end('<h1>Hello Node!!!!</h1>');
}).listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
