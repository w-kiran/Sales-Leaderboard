const express = require("express");
require("dotenv").config();

const salesRoutes = require("./routes/sales");
const leaderboardRoutes = require("./routes/leaderboard");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Sales Leaderboard API running (Prisma + NeonDB)");
});

app.use("/api/sales", salesRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
