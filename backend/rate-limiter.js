import express from "express";
const app = express();
const PORT = 8080;

const cache = new Map();

const rateLimiter = (req, res, next) => {
  const ip = req.ip;
  const REQ_PER_MIN = 5;
  const WINDOW_IN_MS = 60 * 1000;
  const currentTime = Date.now();

  if (!cache.has(ip)) {
    cache.set(ip, []);
  }

  const timestamps = cache.get(ip);

  while (cache.size > 0 && timestamps[0] <= currentTime - WINDOW_IN_MS) {
    timestamps.shift();
  }

  if (timestamps.length >= REQ_PER_MIN) {
    return res.status(439).json({ error: "Rate limit exceeded" });
  }
  timestamps.push(currentTime);
  next();
};

app.get("/", rateLimiter, (req, res) => {
  res.json({ message: "hiii" });
});

app.listen(PORT, () => {
  console.log("Connected");
});
