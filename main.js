// this function adds a new course
function addCourse() {
    var div = document.createElement("div");
    div.className = "course";

    div.innerHTML = '<input type="text" class="cname" placeholder="Course name"> ' +
        '<input type="number" class="cgrade" placeholder="Grade"> ' +
        '<button onclick="deleteCourse(this)">Delete</button>';

    document.getElementById("courses").appendChild(div);
}

// this function deletes a course
function deleteCourse(btn) {
    btn.parentNode.remove();
}

// this function calculates the cgpa
function calculate() {
    var names = document.getElementsByClassName("cname");
    var grades = document.getElementsByClassName("cgrade");
    var sum = 0;

    if (names.length == 0) {
        alert("Add a course first");
        return;
    }

    for (var i = 0; i < names.length; i++) {
        if (names[i].value == "") {
            alert("Please write the course name");
            return;
        }
        if (grades[i].value == "") {
            alert("Please write the grade");
            return;
        }

        var g = Number(grades[i].value);

        if (g < 0 || g > 4) {
            alert("Grade must be from 0 to 4");
            return;
        }

        sum = sum + g;
    }

    var cgpa = sum / names.length;
    var text = "";

    if (cgpa >= 3.75) {
        text = "Excellent";
    } else if (cgpa >= 3) {
        text = "Very Good";
    } else if (cgpa >= 2) {
        text = "Good";
    } else if (cgpa >= 1) {
        text = "Satisfactory";
    } else {
        text = "Poor";
    }

    document.getElementById("answer").innerHTML = cgpa.toFixed(2);
    document.getElementById("message").innerHTML = text;
    document.getElementById("resultbox").style.display = "block";
}

// this function clears everything
function clearAll() {
    document.getElementById("courses").innerHTML = "";
    addCourse();
    document.getElementById("resultbox").style.display = "none";
}
