const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/meetings", require("./routes/meetingRoutes"));

app.listen(5000, () => {
  console.log(`Server Running on port 5000`);
});