const express = require("express");

const app = express();

app.use("/", (req, res) => {
  res.send("im anime");
});

app.listen(3000);
