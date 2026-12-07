javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

// Serve Frontend
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(error => console.log(error));

// GET Tasks
app.get("/api/tasks", async (req, res) => {

    try {
        const tasks = await Task.find().sort({
            createdAt: -1
        });

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

});

// POST Task
app.post("/api/tasks", async (req, res) => {

    try {
        const name = req.body.name?.trim();

        if (!name) {
            return res.status(400).json({
                message: "Task name is required"
            });
        }

        const task = new Task({ name });

        const savedTask = await task.save();

        res.status(201).json(savedTask);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }

});

// UPDATE Task
app.put("/api/tasks/:id", async (req, res) => {

    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            {
                completed: req.body.completed
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json(updatedTask);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }

});

// DELETE Task
app.delete("/api/tasks/:id", async (req, res) => {

    try {
        const deletedTask = await Task.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }

});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
