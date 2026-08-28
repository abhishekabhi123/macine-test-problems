import net from "net"
let currentIndex = 0;

const servers = [
  {
    host: "127.0.0.1",
    port: 8081,
  },
  {
    host: "127.0.0.1",
    port: 8082,
  },
  {
    host: "127.0.0.1",
    port: 8083,
  },
];

function pickStream() {
  let stream = servers[currentIndex];
  currentIndex++;
  if (currentIndex >= servers.length) currentIndex = 0;
  return stream;
}

const server = net.createServer((socket) => {
  let target = pickStream();

  let upstreamSocket = net.createConnection(target);

  // socket.pipe(upstreamSocket);
  // upstreamSocket.pipe(socket);

  socket.on("data", (chunk) => {
    const ok = upstreamSocket.write(chunk)
    if (!ok) {
      // Upstream buffer is full — pause the client so we stop reading
      console.log('Upstream buffer full — pausing client');
      socket.pause();
    }
  })

  upstreamSocket.on('drain', () => {
    // Upstream has cleared its buffer — safe to resume reading from client
    console.log('Upstream drained — resuming client');
    socket.resume();
  });

  // Same thing in reverse for response data
  upstreamSocket.on('data', (chunk) => {
    const ok = socket.write(chunk);
    if (!ok) {
      console.log('Client buffer full — pausing upstream');
      upstreamSocket.pause();
    }
  });

  socket.on('drain', () => {
    console.log('Client drained — resuming upstream');
    upstreamSocket.resume();
  });

  // Clean up both sides on any error or close
  const cleanup = () => {
    socket.destroy();
    upstreamSocket.destroy();
  };

  socket.on('error', cleanup);
  upstreamSocket.on('error', cleanup);
  socket.on('close', cleanup);
  upstreamSocket.on('close', cleanup);

  socket.on("error", () => upstreamSocket.destroy());
  upstreamSocket.on("error", () => socket.destroy());
});

server.listen(8080, () => console.log("Proxy connected"));
