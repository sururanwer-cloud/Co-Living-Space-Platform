import { Router } from "express";
import pool from "../db/pool.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.post("/", authenticate, async (req, res, next) => {
  try {
    const { property_id = null, subject, description } = req.body;
    if (!subject || !description) {
      return res.status(400).json({ message: "Subject and description are required" });
    }

    const result = await pool.query(
      `INSERT INTO complaints (reporter_id, property_id, subject, description)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, property_id || null, subject.trim(), description.trim()]
    );

    return res.status(201).json({ complaint: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get("/me", authenticate, async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT c.*, p.name AS property_name
       FROM complaints c
       LEFT JOIN properties p ON p.id = c.property_id
       WHERE c.reporter_id = $1
       ORDER BY c.created_at DESC`,
      [req.user.id]
    );
    return res.json({ complaints: result.rows });
  } catch (err) {
    return next(err);
  }
});

export default router;
