require("dotenv").config();
const express = require("express");

const bodyParser = require("body-parser");

const cors = require("cors");

const db = require("./db");

const userRoute = require("./routes/usersapi");

const app = express();

app.use(bodyParser.json());

app.use(cors());

app.use("/api/user", userRoute);
//http://localhost:5000/api/user/adduser
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.send("hello world from server");
});

app.listen(port, () => {
  console.log(`Server in running on : http://localhost:${port}`);
});
