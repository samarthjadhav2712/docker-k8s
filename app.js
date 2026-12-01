const express = require("express");
const fs = require("fs");
const client = require("prom-client");

const app = express();
const register = new client.Registry();

client.collectDefaultMetrics({
  register
});

const httpRequestsTotal = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP Requests"
});

register.registerMetric(httpRequestsTotal);

app.use((req, res, next) => {

  httpRequestsTotal.inc();

  next();

});

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Docker Demo";

app.get("/", (req, res) => {
  fs.mkdirSync("./logs", { recursive: true });
  fs.appendFileSync(
    "./logs/access.log",
    `Visited at ${new Date()}\n`
  );

  res.send(`Welcome to ${APP_NAME}`);
});

app.get("/metrics", async (req, res) => {

  res.set("Content-Type", register.contentType);

  res.end(await register.metrics());

});

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});