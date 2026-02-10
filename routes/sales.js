const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.post("/", async (req, res) => {
  try {
    const { agentName, amount, deals } = req.body;

    if (!agentName || amount <= 0 || deals <= 0) {
      return res.status(400).json({ error: "Invalid input data" });
    }

    const sale = await prisma.sale.create({
      data: { agentName, amount, deals }
    });

    res.status(201).json({ message: "Sale recorded", sale });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;