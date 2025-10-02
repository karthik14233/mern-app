const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewurlParser : true,
  useUnifiedTopology : true,
})
.then(() => console.log(" Connected to MongoDB"))
.catch((err) => {
    console.error("❌ MongoDB Atlas connection failed:");
    console.error(err.message);
    process.exit(1);
  });

const taskRoutes = require("./routes/tasks");
app.use("/api/tasks", taskRoutes);

app.get("/", (req , res) => {
  res.send("welcome to the task API");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('server running ' + PORT);
  console.log("http://localhost:${PORT})");

});