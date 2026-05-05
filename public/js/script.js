const API = "http://localhost:3000/api/students";

async function loadStudents() {
    const res = await fetch(API);
    const data = await res.json();

    const table = document.getElementById("table");
    table.innerHTML = "";

    data.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.course}</td>
                <td>${s.marks}</td>
            </tr>
        `;
    });
}

async function addStudent() {
    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const marks = document.getElementById("marks").value;

    // ❗ basic validation
    if (!name || !course || !marks) {
        alert("Please fill all fields");
        return;
    }
    await fetch(API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ name, course, marks })
    });

    // ✅ clear input fields
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("marks").value = "";

    await loadStudents();
}

loadStudents();