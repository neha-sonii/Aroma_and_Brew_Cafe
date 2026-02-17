const path = require("path");
const express = require("express");

const app = express();
const port = Number(process.env.PORT) || 3000;
const publicDir = path.join(__dirname, "public");

app.disable("x-powered-by");

app.get("/favicon.ico", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.sendFile(path.join(publicDir, "favicon.ico"));
});

app.get("/assets/favicon-cup.png", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.sendFile(path.join(publicDir, "assets", "favicon-cup.png"));
});

app.use(
  express.static(publicDir, {
    extensions: ["html"],
    maxAge: "1h"
  })
);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(port, () => {
  console.log(`Aroma & Brew landing page running on http://localhost:${port}`);
});
