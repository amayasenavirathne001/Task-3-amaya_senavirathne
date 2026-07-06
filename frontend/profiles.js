const API_URL = "http://localhost:5000/api/students";
const studentList = document.getElementById("studentList");

async function fetchStudents() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch");
    const result = await res.json();

    studentList.innerHTML = "";

    if (!result.data || result.data.length === 0) {
      studentList.innerHTML = `<div style="padding: 2rem; text-align: center; color: #4b6f84;">✨ No profiles yet. <a href="index.html" style="color: #0f3d57; font-weight: 500;">Create one</a></div>`;
      return;
    }

    result.data.forEach((student) => {
      const div = document.createElement("div");
      div.className = "student-card";

      const infoDiv = document.createElement("div");
      infoDiv.innerHTML = `
        <h3>${student.name}</h3>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Age:</strong> ${student.age}</p>
      `;

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "actions";

      const editBtn = document.createElement("button");
      editBtn.className = "edit-btn";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        // Save student to sessionStorage and redirect to index
        sessionStorage.setItem("editStudent", JSON.stringify(student));
        window.location.href = "index.html";
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", async () => {
        if (confirm(`Delete "${student.name}"?`)) {
          await fetch(`${API_URL}/${student._id}`, { method: "DELETE" });
          fetchStudents(); // Refresh the list
        }
      });

      actionsDiv.appendChild(editBtn);
      actionsDiv.appendChild(deleteBtn);

      div.appendChild(infoDiv);
      div.appendChild(actionsDiv);
      studentList.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    studentList.innerHTML = `<div style="color: #b02a37; padding: 1rem;">⚠️ Could not load profiles. Is the backend running?</div>`;
  }
}

// Initial fetch
fetchStudents();