const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const routes = require("./routes/urlRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to the URL Shortener API");
});

routes(app);

// Start server immediately (no DB check)
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
