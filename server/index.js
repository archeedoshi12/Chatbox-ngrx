const http = require("http");
const express = require("express");
const { setSocketInstance } = require("./controller/socket");
const router = require('./routes/calculateRoute');
const cors = require("cors");
const path = require("path");
const dotenv = require('dotenv');

const app = express();
app.use(express.json());

app.use(cors());
dotenv.config();

const httpServer = new http.Server(app);
setSocketInstance(httpServer, { cors: { origin: "*" } });

const port = process.env.PORT;

app.use("/calculateRoute",router);

app.get("/", (req, res) => {
  res.status(200).send("Hello Everyone");
});

httpServer.listen(port, () => {
  console.log("Server on port " + port);
});