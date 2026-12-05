
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.send("Todo List API is running!");
});

// Todo routes
app.use("/api/todos", require("./routes/todoRoutes"));

// Serve the frontend and its static assets from the same origin
app.use(express.static(path.join(__dirname, "../frontend")));

// Connect MongoDB
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        const port = process.env.PORT || 5000;

        app.listen(port, "0.0.0.0", () => {
            console.log(`Server running on port ${port}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    });