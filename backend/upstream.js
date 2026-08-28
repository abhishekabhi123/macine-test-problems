import http from "http"

const port = process.argv[2]
const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": 'text/plain' });
    res.end(`Hello from port ${port}\n`);
})

server.listen(port, () => {
    console.log('Server listening on ' + port);

})