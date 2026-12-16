// ===== FRONTEND: browser mein chalne wala code =====

// Backend ka address (backend alag port par chalta hai)
const API = "http://localhost:3000";

const statusText = document.getElementById("status");
const form = document.getElementById("lead-form");
const list = document.getElementById("lead-list");
const count = document.getElementById("count");

// 1) Backend zinda hai? Haan to leads laao
async function start() {
    try {
        const res = await fetch(API + "/api/hello");
        const data = await res.json();
        statusText.textContent = "🟢 " + data.message;
        loadLeads();
    } catch (error) {
        statusText.textContent = "🔴 Backend band hai. Terminal mein: node server.js";
    }
}

// 2) Backend se saari leads maango aur list mein dikhao
async function loadLeads() {
    const res = await fetch(API + "/api/leads");
    const leads = await res.json();

    count.textContent = leads.length;
    list.innerHTML = "";

    leads.forEach(function (lead) {
        const li = document.createElement("li");
        li.textContent = lead.name + " • " + lead.phone + " • " + lead.service;

        const btn = document.createElement("button");
        btn.textContent = "🗑️";
        btn.className = "delete-btn";
        btn.addEventListener("click", function () {
            deleteLead(lead.id);
        });
        li.appendChild(btn);

        list.appendChild(li);
    });
}

// 4) Ek lead delete karo, phir list dobara laao
async function deleteLead(id) {
    await fetch(API + "/api/leads/" + id, { method: "DELETE" });   // 🧩 3
    loadLeads();                                                        // 🧩 4
}


// 3) Form bharne par nayi lead backend ko bhejo
form.addEventListener("submit", async function (event) {
    event.preventDefault(); // page reload mat karo

    const lead = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        service: document.getElementById("service").value,
    };

    const res = await fetch(API + "/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
    });

    if (!res.ok) {
        const data = await res.json();
        alert(data.error);
        return;
    }

    form.reset();
    loadLeads();
});

start();