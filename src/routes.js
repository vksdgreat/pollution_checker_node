import express from "express";
import { getCities } from "./services/pollutionService.js";

const router = express.Router();

// Default route -> PL
router.get("/cities", async (req, res) => {
  try {
    const cities = await getCities("PL"); // default
    res.json(cities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch cities" });
  }
});

// route -> accepts country param
router.get("/cities/:country", async (req, res) => {
  try {
    const { country } = req.params;
    const cities = await getCities(country);
    res.json(cities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch cities" });
  }
});

export default router;