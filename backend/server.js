const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Mongo error:", err));

const quizRoutes = require("./routes/quizRoutes");
app.use("/api/quizzes", quizRoutes);

app.get("/", (req, res) => {
  res.send("Quiz App Backend Running!");
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
