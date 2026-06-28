const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all notes
router.get("/", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM notes ORDER BY created_at DESC"
        );

        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get one note
router.get("/:id", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM notes WHERE id=$1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

// Add note
router.post("/", async (req, res) => {

    const { title, content } = req.body;

    try {

        const result = await db.query(
            `INSERT INTO notes(title,content)
             VALUES($1,$2)
             RETURNING *`,
            [title, content]
        );

        res.status(201).json(result.rows[0]);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

// Update note
router.put("/:id", async (req, res) => {

    const { title, content } = req.body;

    try {

        const result = await db.query(
            `UPDATE notes
             SET title=$1,
                 content=$2,
                 updated_at=NOW()
             WHERE id=$3
             RETURNING *`,
            [title, content, req.params.id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Note not found"
            });

        }

        res.json(result.rows[0]);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

// Delete note
router.delete("/:id", async (req, res) => {

    try {

        const result = await db.query(
            "DELETE FROM notes WHERE id=$1 RETURNING *",
            [req.params.id]
        );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Note not found"
            });

        }

        res.json({
            message: "Note deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

module.exports = router;