let students=[];
let id = 1;

    const form = document.getElementById("studentForm");
     const tableBody = document.getElementById("tableBody");
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const clas = document.getElementById("clas").value.trim();
    const marks = document.getElementById("marks").value.trim();
       
    // validation
    if(name === "" || roll === "" || clas === "" || marks === "")
    {
        alert("Please fill all feilds!");
        return;
    }

    const editIndex = form.getAttribute("data-edit-index");
    if(editIndex !==null) {
        students[editIndex] = {
            ...students[editIndex],
            name,
            roll,
            clas,
            marks
        };

    form.removeAttribute("data-edit-index");
    } else {
        const student = {
            id: id++,
            name,
            roll,
            clas,
            marks
        };

        //add array
    students.push(student);
    }

    form.reset();
    //display update
    updateStudents();

    //display
    // document.getElementById("studentForm").reset();
    //alert
    alert("Student added Successfully!");
    });

// function to display students in table
function updateStudents()

{
    tableBody.innerHTML = "";
   
    // clear table
    students.forEach((stu, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${stu.id}</td>
                <td>${stu.name}</td>
                <td>${stu.roll}</td>
                <td>${stu.clas}</td>
                <td>${stu.marks}</td>
                <td>
                    <button onclick="editstudent(${index})">✏️</button>
                    <button onclick="deletestudent(${index})">🗑️</button>
                </td>
            </tr>
        `;
           
    });
}

// edit students
function editstudent(index) {
    const stu = students[index];

    document.getElementById("name").value = stu.name;
    document.getElementById("roll").value = stu.roll;
    document.getElementById("clas").value = stu.clas;
    document.getElementById("marks").value = stu.marks;

    form.setAttribute("data-edit-index", index);

}

function deletestudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        updateStudents();
    }
}