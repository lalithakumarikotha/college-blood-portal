"use strict";
const form = document.getElementById("regForm");
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
        student_id: document.getElementById("sid").value,
        name: document.getElementById("student_name").value,
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        branch: document.getElementById("branch").value,
        blood_group: document.getElementById("blood").value
    };
    const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    if (res.ok) {
        alert("Student Registered Successfully ✅");
        window.location.href = "dashboard.html";
    }
});
