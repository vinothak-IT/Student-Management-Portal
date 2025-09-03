let students = [];
let editId = null; // Track which student is being edited

// Show/hide "Other course" input
document.getElementById('course').addEventListener('change', function() {
  const otherCourseInput = document.getElementById('otherCourse');
  if (this.value === 'Other') {
    otherCourseInput.style.display = 'block';
    otherCourseInput.required = true;
  } else {
    otherCourseInput.style.display = 'none';
    otherCourseInput.required = false;
    otherCourseInput.value = '';
  }
});

// Handle form submission
document.getElementById('studentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const rollNo = document.getElementById('rollNo').value.trim();
  const email = document.getElementById('email').value.trim();
  const courseSelect = document.getElementById('course').value;
  const otherCourse = document.getElementById('otherCourse').value.trim();

  const message = document.getElementById('message');
  message.textContent = ""; // reset warning

  // Validation rules
  if (!/^[0-9]+$/.test(rollNo)) {
    message.textContent = "⚠️ Please enter only numbers in Roll Number";
    return;
  }
  if (!/^[A-Za-z ]+$/.test(name)) {
    message.textContent = "⚠️ Please enter a valid Name (Alphabets only)";
    return;
  }
  if (courseSelect === "Other" && !/^[A-Za-z ]+$/.test(otherCourse)) {
    message.textContent = "⚠️ Please enter a valid Course name";
    return;
  }

  const course = (courseSelect === 'Other') ? otherCourse : courseSelect;

  if (editId) {
    // Update existing student
    students = students.map(student =>
      student.id === editId
        ? { ...student, name, rollNo, email, course }
        : student
    );
    editId = null;
    document.getElementById('submitBtn').textContent = "Add Student";
  } else {
    // Add new student
    const student = {
      id: Date.now(),
      name,
      rollNo,
      email,
      course
    };
    students.push(student);
  }

  displayStudents();

  // Reset form
  document.getElementById('studentForm').reset();
  document.getElementById('otherCourse').style.display = 'none';
  document.getElementById('otherCourse').required = false;
});

// Display student list
function displayStudents() {
  const studentList = document.getElementById('studentList');

  if (students.length === 0) {
    studentList.innerHTML = '<p>No students added yet.</p>';
    return;
  }

  studentList.innerHTML = students.map(student => `
    <div class="student-card">
      <div class="student-info">
        <h3>${student.name}</h3>
        <p><strong>Roll No:</strong> ${student.rollNo}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Course:</strong> ${student.course}</p>
      </div>
      <div class="btn-group">
        <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

// Delete student
function deleteStudent(id) {
  students = students.filter(student => student.id !== id);
  displayStudents();
}

// Edit student
function editStudent(id) {
  const student = students.find(s => s.id === id);
  if (!student) return;

  // Fill form with current student data
  document.getElementById('name').value = student.name;
  document.getElementById('rollNo').value = student.rollNo;
  document.getElementById('email').value = student.email;

  const courseSelect = document.getElementById('course');
  if (["IT","AI/DS","ECE","EEE","CSE"].includes(student.course)) {
    courseSelect.value = student.course;
    document.getElementById('otherCourse').style.display = 'none';
  } else {
    courseSelect.value = "Other";
    document.getElementById('otherCourse').style.display = 'block';
    document.getElementById('otherCourse').value = student.course;
  }

  // Switch to edit mode
  editId = id;
  document.getElementById('submitBtn').textContent = "Update Student";
}

// Initial display
displayStudents();