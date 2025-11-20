
import { db } from "../db.js";

// Convert to UTC
const toUTC = (time) => new Date(time).toISOString().slice(0, 19).replace('T', ' ');

export const createSlot = (req, res) => {
  const { start_time, end_time } = req.body;
  const user_id = req.user.id;

  const nowUTC = new Date();
  const slotStart = new Date(start_time);
  const slotEnd = new Date(end_time);

  // Validation without libraries
  if (slotEnd <= slotStart) return res.status(400).json({ message: "End time must be after start time" });

  const diffMinutes = (slotEnd - slotStart) / (1000 * 60);
  if (diffMinutes < 15) return res.status(400).json({ message: "Slot must be at least 15 minutes long" });

  const diffNow = (slotStart - nowUTC) / (1000 * 60 * 60);
  if (diffNow < 2) return res.status(400).json({ message: "Slot must be at least 2 hours in future" });

  // Check for collision
  const collisionQuery = `
    SELECT * FROM slots 
    WHERE (start_time < ? AND end_time > ?) OR (start_time < ? AND end_time > ?)
  `;

  db.query(collisionQuery, [end_time, start_time, end_time, start_time], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    if (results.length > 0) return res.status(400).json({ message: "Time slot collision detected" });

    const insertQuery = "INSERT INTO slots (user_id, start_time, end_time) VALUES (?, ?, ?)";
    db.query(insertQuery, [user_id, toUTC(start_time), toUTC(end_time)], (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });
      res.status(201).json({ message: "Slot created successfully" });
    });
  });
};

export const getSlots = (req, res) => {
  db.query("SELECT * FROM slots ORDER BY start_time ASC", (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

export const updateSlot = (req, res) => {
  const { id } = req.params;
  const { start_time, end_time } = req.body;

  db.query("UPDATE slots SET start_time=?, end_time=? WHERE id=?", [toUTC(start_time), toUTC(end_time), id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Slot updated successfully" });
  });
};

export const deleteSlot = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM slots WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Slot deleted successfully" });
  });
};