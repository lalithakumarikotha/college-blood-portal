interface Student {
  student_id: string;
  name: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  branch: string;
  blood_group: string;
}

const form = document.getElementById("regForm") as HTMLFormElement;

form.addEventListener("submit", async (e: Event) => {
  e.preventDefault();

  const data: Student = {
    student_id: (document.getElementById("sid") as HTMLInputElement).value,
    name: (document.getElementById("student_name") as HTMLInputElement).value,
    age: Number((document.getElementById("age") as HTMLInputElement).value),
    gender: (document.getElementById("gender") as HTMLSelectElement).value,
    email: (document.getElementById("email") as HTMLInputElement).value,
    phone: (document.getElementById("phone") as HTMLInputElement).value,
    branch: (document.getElementById("branch") as HTMLSelectElement).value,
    blood_group: (document.getElementById("blood") as HTMLSelectElement).value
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
