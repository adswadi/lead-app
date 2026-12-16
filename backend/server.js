// ===== BACKEND: Lead App ka server =====
const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;
const DATA_FILE = __dirname + "/leads.json";

app.use(cors());          // frontend (doosre port) ko baat karne do
app.use(express.json());  // frontend se aaya JSON padh sako

// leads.json se saari leads padho
function readLeads() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// saari leads leads.json mein likh do
function saveLeads(leads) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2));
}

// 1) Test: backend zinda hai?
app.get("/api/hello", function (req, res) {
    res.json({ message: "Namaste! Backend chal raha hai 🚀" });
});

// 2) Saari leads bhejo
app.get("/api/leads", function (req, res) {
    res.json(readLeads());
});

// 3) Nayi lead save karo
app.post("/api/leads", function (req, res) {
    const name = req.body.name;
    const phone = req.body.phone;
    const service = req.body.service;

    if (!name || !phone) {
        return res.status(400).json({ error: "Naam aur phone dono zaroori hain" });
    }

    const leads = readLeads();
    const newLead = {
        id: Date.now(),
        name: name,
        phone: phone,
        service: service,
        date: new Date().toLocaleString("en-IN"),
    };
    leads.push(newLead);
    saveLeads(leads);
    res.status(201).json(newLead);
});
// 4) Ek lead delete karo
app.delete("/api/leads/:id", function (req, res) {
    const id = Number(req.params.id);   // URL se id nikalo
    const leads = readLeads();

    const bachiHui = leads.filter(function (lead) {
        return lead.id !== id;        // 🧩 1: kis cheez se compare karna hai?
    });

    saveLeads(bachiHui);                     // 🧩 2: file mein SAVE karne wala function?
    res.json({ message: "Lead delete ho gayi" });
});
app.listen(PORT, function () {
    console.log("✅ Backend chalu hai: http://localhost:" + PORT);
});