"use strict";
const tableBody = document.getElementById("data");
const branchInput = document.getElementById("branch");
const bloodInput = document.getElementById("blood");
async function loadData() {
    const res = await fetch(`http://127.0.0.1:5000/students?branch=${branchInput.value}&blood=${bloodInput.value}`);
    const students = await res.json();
    tableBody.innerHTML = "";
    students.forEach(s => {
        tableBody.innerHTML += `
      <tr class="border-t text-center">
        <td>${s.student_id}</td>
        <td>${s.name}</td>
        <td>${s.branch}</td>
        <td>${s.blood_group}</td>
        <td>
          <button onclick="deleteStudent('${s.student_id}')"
            class="bg-red-500 text-white px-3 py-1 rounded">
            Delete
          </button>
        </td>
      </tr>
    `;
    });
}
async function deleteStudent(id) {
    await fetch(`http://127.0.0.1:5000/delete/${id}`, { method: "DELETE" });
    loadData();
}
// expose to window (important)
window.deleteStudent = deleteStudent;
loadData();
