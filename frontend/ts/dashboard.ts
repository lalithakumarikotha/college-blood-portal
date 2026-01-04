interface StudentRow {
  student_id: string;
  name: string;
  branch: string;
  blood_group: string;
}

const tableBody = document.getElementById("data") as HTMLTableSectionElement;
const branchInput = document.getElementById("branch") as HTMLInputElement;
const bloodInput = document.getElementById("blood") as HTMLInputElement;

async function loadData(): Promise<void> {
  const res = await fetch(
    `http://127.0.0.1:5000/students?branch=${branchInput.value}&blood=${bloodInput.value}`
  );

  const students: StudentRow[] = await res.json();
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

async function deleteStudent(id: string): Promise<void> {
  await fetch(`http://127.0.0.1:5000/delete/${id}`, { method: "DELETE" });
  loadData();
}

// expose to window (important)
(window as any).deleteStudent = deleteStudent;

loadData();
