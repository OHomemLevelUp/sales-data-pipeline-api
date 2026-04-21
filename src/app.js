const express = require("express");

const salesRoutes = require("./routes/salesRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

// Middleware para aceitar JSON
app.use(express.json());

// Rotas
app.use("/sales", salesRoutes);
app.use("/analytics", analyticsRoutes);

// Rota inicial
app.get("/", (req, res) => {
    res.send("Sales Data Pipeline API is running 🚀");
});

module.exports = app;