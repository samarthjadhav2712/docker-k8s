const express = require("express");
const fs = require("fs");

const app = express();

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

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});