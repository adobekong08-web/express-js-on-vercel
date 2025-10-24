const express = require("express");
const app = express();
app.use(express.json());

// ✅ LINE Webhook Path
app.post("/webhook", (req, res) => {
  console.log("LINE Webhook Received:", req.body);
  res.status(200).send("OK");
});

// ✅ หน้าเช็กสถานะ (ดูว่าเซิร์ฟเวอร์รันไหม)
app.get("/", (req, res) => {
  res.send("LINE webhook server is running ✅");
});

module.exports = app;
