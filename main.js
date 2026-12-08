let teachers = [];
let addteacher = document.getElementById("addteacher");
let myform = document.getElementById("form");
let editId = null;

addteacher.addEventListener("click", function(a) {
    a.preventDefault();
    let form = document.getElementById("mainform");
    form.style.display = "flex";
    myform.reset();
    editId = null;
    document.getElementById("saveBtn").textContent = "Save Teacher";
});

myform.addEventListener("submit", function(e) {
    e.preventDefault();

  
    let name = document.getElementById("teacherName").value.trim();
    let email = document.getElementById("teacherEmail").value.trim();
    let phone = document.getElementById("teacherPhone").value.trim();
    let subject = document.getElementById("teacherSubject").value;
    let groups = document.getElementById("teacherGroups").value;
    let status = document.getElementById("teacherStatus").value;

    let nameRegex = /^[A-Za-z\s]{3,30}$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^01[0125][0-9]{8}$/;

    if (!nameRegex.test(name)) {
        alert("Please enter a valid name");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Please enter a valid email");
        return;
    }

    if (!phoneRegex.test(phone)) {
        alert("Please enter a valid Egyptian phone number");
        return;
    }

    if (editId === null) {
        let newTeacher = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            groups: groups,
            status: status,
            date: new Date().toLocaleDateString()
        };
        teachers.push(newTeacher);
        alert("Teacher Added Successfully!");
    } else {
        let teacher = teachers.find(function(teacher) {
            return teacher.id === editId;
        });
        teacher.name = name;
        teacher.email = email;
        teacher.phone = phone;
        teacher.subject = subject;
        teacher.groups = groups;
        teacher.status = status;
        alert("Teacher Updated Successfully!");
        editId = null;
    }

    renderTeachers();
    myform.reset();
    document.getElementById("mainform").style.display = "none";
    document.getElementById("saveBtn").textContent = "Save Teacher";
});

function renderTeachers() {
    let table = document.getElementById("teacherTable");
    table.innerHTML = "";

    teachers.forEach(function(teacher) {
        function updateStats() {
    let total = teachers.length;

    let active = teachers.filter(function(teacher) {
        return teacher.status === "Active";
    }).length;

    let inactive = teachers.filter(function(teacher) {
        return teacher.status === "Inactive";
    }).length;
        let newTeachers = teachers.filter(function(teacher) {
        return teacher.status === "Inactive";
    }).length;

    document.getElementById("totalTeachers").textContent = total;
    document.getElementById("activeTeachers").textContent = active;
    document.getElementById("inactiveTeachers").textContent = inactive;
    document.getElementById("newTeachers").textContent = newTeachers;
}

        let row = document.createElement("tr");
        let values = [
            teacher.name,
            teacher.email,
            teacher.phone,
            teacher.subject,
            "Groups " + teacher.groups,
            teacher.status,
            teacher.date
        ];

        values.forEach(function(value) {
            let td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);
        });

        let action = document.createElement("td");

  
        let editBtn = document.createElement("button");
        editBtn.className = "btn btn-warning btn-sm me-2";
        editBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Edit';
        editBtn.onclick = function() {
            editId = teacher.id;
            document.getElementById("teacherName").value = teacher.name;
            document.getElementById("teacherEmail").value = teacher.email;
            document.getElementById("teacherPhone").value = teacher.phone;
            document.getElementById("teacherSubject").value = teacher.subject;
            document.getElementById("teacherGroups").value = teacher.groups;
            document.getElementById("teacherStatus").value = teacher.status;
            document.getElementById("saveBtn").textContent = "Update Teacher";
            document.getElementById("mainform").style.display = "flex";
        };

     
        let deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-danger btn-sm";
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
        deleteBtn.onclick = function() {
            if (!confirm("Are you sure you want to delete this teacher?")) return;
            teachers = teachers.filter(function(item) {
                return item.id !== teacher.id;
            });
            renderTeachers();
        };

        action.appendChild(editBtn);
        action.appendChild(deleteBtn);
        row.appendChild(action);
        table.appendChild(row);
        updateStats();
    });
}

renderTeachers();


