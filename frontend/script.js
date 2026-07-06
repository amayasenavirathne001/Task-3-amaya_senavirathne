const API_URL = "http://localhost:5000/api/students";

const studentForm = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const ageInput = document.getElementById("age");
const saveBtn = document.getElementById("saveBtn");

// Handle form submit (create or update)
studentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const studentData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value.trim(),
    age: Number(ageInput.value)
  };

  try {
    if (studentId.value) {
      // Update existing student
      await fetch(`${API_URL}/${studentId.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
      });
    } else {
      // Create new student
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentData)
      });
    }

    studentForm.reset();
    studentId.value = "";
    saveBtn.textContent = "➕ Save Student";
    // Redirect to profiles page after save
    window.location.href = "profiles.html";
  } catch (err) {
    console.error("Save error:", err);
    alert("Could not save student. Make sure the backend is running.");
  }
});

// Check if we're editing a student (data passed from profiles page)
window.addEventListener("DOMContentLoaded", () => {
  const editData = sessionStorage.getItem("editStudent");
  if (editData) {
    try {
      const student = JSON.parse(editData);
      studentId.value = student._id;
      nameInput.value = student.name;
      emailInput.value = student.email;
      courseInput.value = student.course;
      ageInput.value = student.age;
      saveBtn.textContent = "✏️ Update Student";
      sessionStorage.removeItem("editStudent");
    } catch (_) {}
  }
});