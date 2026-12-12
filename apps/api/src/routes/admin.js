import { Router } from "express";
import pool from "../db/pool.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = Router();

router.use(authenticate, authorize("admin"));

router.get("/kpis", async (req, res, next) => {
  try {
    const [usersRes, propsRes, roomsRes, bookingsRes] = await Promise.all([
      pool.query(
        `SELECT COUNT(*)::int AS total_users,
                COUNT(*) FILTER (WHERE verification_status = 'verified')::int AS verified_users,
                COUNT(*) FILTER (WHERE bio IS NOT NULL AND bio <> '')::int AS completed_profiles
         FROM users`
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total_properties,
                COUNT(*) FILTER (WHERE approval_status = 'approved')::int AS approved_properties,
                COUNT(*) FILTER (WHERE approval_status = 'pending')::int AS pending_properties
         FROM properties`
      ),
      pool.query(
        `SELECT COALESCE(SUM(capacity), 0)::int AS total_beds,
                COALESCE(SUM(occupied_count), 0)::int AS occupied_beds
         FROM rooms`
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total_bookings,
                COUNT(*) FILTER (WHERE status = 'approved')::int AS approved_bookings
         FROM bookings`
      )
    ]);

    const u = usersRes.rows[0];
    const p = propsRes.rows[0];
    const r = roomsRes.rows[0];
    const b = bookingsRes.rows[0];

    const occupancyRate = r.total_beds > 0 ? Math.round((r.occupied_beds / r.total_beds) * 100) : 0;
    const profileCompletionRate =
      u.total_users > 0 ? Math.round((u.completed_profiles / u.total_users) * 100) : 0;
    const bookingConversionRate =
      b.total_bookings > 0 ? Math.round((b.approved_bookings / b.total_bookings) * 100) : 0;

    return res.json({
      kpis: {
        total_users: u.total_users,
        verified_users: u.verified_users,
        profile_completion_rate: profileCompletionRate,
        total_properties: p.total_properties,
        approved_properties: p.approved_properties,
        pending_properties: p.pending_properties,
        occupancy_rate: occupancyRate,
        total_bookings: b.total_bookings,
        booking_conversion_rate: bookingConversionRate
      }
    });
  } catch (err) {
    return next(err);
  }
});

router.get("/users", async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, role, phone, gender, occupation, verification_status, id_document_url, is_active, created_at
       FROM users
       ORDER BY created_at DESC`
    );
    return res.json({ users: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.patch("/users/:id/verify", async (req, res, next) => {
  try {
    const { verification_status } = req.body;
    if (!["verified", "rejected", "pending", "unverified"].includes(verification_status)) {
      return res.status(400).json({ message: "Invalid verification status" });
    }
    const result = await pool.query(
      `UPDATE users
       SET verification_status = $1
       WHERE id = $2
       RETURNING id, name, email, role, verification_status`,
      [verification_status, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json({ user: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.patch("/users/:id/status", async (req, res, next) => {
  try {
    const { is_active } = req.body;
    const result = await pool.query(
      `UPDATE users
       SET is_active = $1
       WHERE id = $2
       RETURNING id, name, email, role, is_active`,
      [Boolean(is_active), req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json({ user: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get("/properties", async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT p.*, u.name AS owner_name, u.email AS owner_email
       FROM properties p
       JOIN users u ON u.id = p.owner_id
       ORDER BY p.approval_status = 'pending' DESC, p.created_at DESC`
    );
    return res.json({ properties: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.patch("/properties/:id/approval", async (req, res, next) => {
  try {
    const { approval_status } = req.body;
    if (!["approved", "rejected", "pending"].includes(approval_status)) {
      return res.status(400).json({ message: "Invalid approval status" });
    }
    const result = await pool.query(
      "UPDATE properties SET approval_status = $1 WHERE id = $2 RETURNING *",
      [approval_status, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found" });
    }
    return res.json({ property: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get("/amenities", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM amenities ORDER BY category, name");
    return res.json({ amenities: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.post("/amenities", async (req, res, next) => {
  try {
    const { name, category = "essentials" } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Amenity name is required" });
    }
    const result = await pool.query(
      "INSERT INTO amenities (name, category) VALUES ($1, $2) RETURNING *",
      [name.trim(), category.trim()]
    );
    return res.status(201).json({ amenity: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.delete("/amenities/:id", async (req, res, next) => {
  try {
    await pool.query("DELETE FROM amenities WHERE id = $1", [req.params.id]);
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

router.get("/complaints", async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT c.*, u.name AS reporter_name, u.email AS reporter_email, p.name AS property_name
       FROM complaints c
       JOIN users u ON u.id = c.reporter_id
       LEFT JOIN properties p ON p.id = c.property_id
       ORDER BY c.created_at DESC`
    );
    return res.json({ complaints: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.patch("/complaints/:id", async (req, res, next) => {
  try {
    const { status, admin_notes } = req.body;
    if (status && !["open", "in_review", "resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid complaint status" });
    }
    const result = await pool.query(
      `UPDATE complaints
       SET status = COALESCE($1, status),
           admin_notes = COALESCE($2, admin_notes)
       WHERE id = $3
       RETURNING *`,
      [status, admin_notes, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Complaint not found" });
    }
    return res.json({ complaint: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

export default router;
