const express = require('express');
const router = express.Router();
const db = require('../db');
console.log("students.js file is running");
console.log("DB:", db);
console.log("TYPE:", typeof db);
// GET students
router.get('/', (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.send(err);
        res.json(result);
    });
});

// POST student
router.post('/', (req, res) => {
    const { name, course, marks } = req.body;

    db.query(
        "INSERT INTO students (name, course, marks) VALUES (?, ?, ?)",
        [name, course, marks],
        (err) => {
            if (err) return res.send(err);
            res.send("Student Added");
        }
    );
});

module.exports = router;