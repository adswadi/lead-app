// ===== BACKEND: Lead App ka server =====
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());          // frontend (doosre port) ko baat karne do
app.use(express.json());  // frontend se aaya JSON padh sako

// Test: backend zinda hai?
app.get("/api/hello", function (req, res) {
    res.json({ message: "Namaste! Backend chal raha hai 🚀" });
});

app.listen(PORT, function () {
    console.log("✅ Backend chalu hai: http://localhost:" + PORT);
});