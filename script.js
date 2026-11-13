let students = [];

// Calculate student performance
function getPerformance(marks) {
    if (marks >= 80) {
        return "Excellent";
    } else if (marks >= 70) {
        return "Very Good";
    } else if (marks >= 60) {
        return "Good";
    } else if (marks >= 50) {
        return "Average";
    } else {
        return "Failed";
    }
}

// Register student
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let age = Number(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let course = document.getElementById("course").value;
    let marks = Number(document.getElementById("marks").value);

    let message = document.getElementById("message");

    // Validation
    if (name === "" || !age || !gender || !course ||
        document.getElementById("marks").value === "" ||
        age < 1 || marks < 0 || marks > 100) {

        message.textContent = "Please enter valid information!";
        message.style.color = "red";
        return;
    }

    // Create student object
    let student = {
        id: Date.now(),
        name: name,
        age: age,
        gender: gender,
        course: course,
        marks: marks
    };

    students.push(student);

    message.textContent = "Student registered successfully!";
    message.style.color = "green";

    this.reset();

    displayStudents();
    updateDashboard();
});

// Display student records
function displayStudents(list = students) {
    let table = document.getElementById("studentList");

    table.innerHTML = "";

    if (list.length === 0) {
        table.innerHTML = <tr><td colspan="7">No students found.</td></tr>;
        return;
    }

    list.forEach(function(student) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>
            <td>${student.course}</td>
            <td>${student.marks}</td>
            <td>${getPerformance(student.marks)}</td>
            <td>
                <button onclick="updateMarks(${student.id})">Update</button>
                <button onclick="deleteStudent(${student.id})">Delete</button>
            </td>
        `;

        table.appendChild(row);
    });
}

// Update dashboard statistics
function updateDashboard() {
    let total = students.length;

    let passed = students.filter(student => student.marks >= 50).length;

    let failed = students.filter(student => student.marks < 50).length;

    let average = total === 0 ? 0 :
        students.reduce((sum, student) => sum + student.marks, 0) / total;

    document.getElementById("total").textContent = total;
    document.getElementById("passed").textContent = passed;
    document.getElementById("failed").textContent = failed;
    document.getElementById("average").textContent = average.toFixed(1);
}

// Search students by name
document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let results = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents(results);
});

// Update student marks
function updateMarks(id) {

    let student = students.find(student => student.id === id);

    let newMarks = prompt("Enter new marks (0-100):");

    if (newMarks === null || newMarks.trim() === "") {
        return;
    }

    let marks = Number(newMarks);

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
        alert("Please enter marks between 0 and 100.");
        return;
    }

    student.marks = marks;

    displayStudents();
    updateDashboard();
}

// Delete student
function deleteStudent(id) {

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {

        students = students.filter(student => student.id !== id);

        displayStudents();
        updateDashboard();
    }
}

// Initial display
displayStudents();
updateDashboard();