const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const aggregated = await prisma.sale.groupBy({
      by: ["agentName"],
      _sum: {
        amount: true,
        deals: true
      },
      orderBy: {
        _sum: {
          amount: "desc"
        }
      }
    });

    let rank = 0;
    let previousSales = null;

    const leaderboard = aggregated.map((row) => {
      const totalSales = Number(row._sum.amount);

      if (previousSales === null || totalSales < previousSales) {
        rank++;
      }

      previousSales = totalSales;

      return {
        rank,
        agentName: row.agentName,
        totalSales,
        totalDeals: row._sum.deals
      };
    });

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: "Failed to generate leaderboard" });
  }
});

module.exports = router;