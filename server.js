const dotenv = require("dotenv");
const express = require("express");
const connectDB = require("./db/db");

dotenv.config();

connectDB();
const app = express();

const PORT = process.env.PORT || 4000;

app.listen(PORT, console.log(`Server is up and running on port: ${PORT}`));
