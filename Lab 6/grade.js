// =========================================================================
// ERROR LOG (Part 1)
// Error 1 (grade.html, Line 9): Missing 'return' in onsubmit="return checkMark()", causing page reload.
// Error 2 (grade.html, Line 17): Typo in onclick="showtable()", should be showTable().
// Error 3 (grade.html, Line 19): Wrong script src "grades.js", should be "grade.js".
// Error 4 (grade.js, Line 2 & 3): Missing '=' assignment operators for variables name and mark.
// Error 5 (grade.js, Line 3): Mismatched bracket ["mark"), should be ["mark"].
// Error 6 (grade.js, Line 4): Used assignment '=' instead of comparison '===' in if (name === "").
// Error 7 (grade.js, Line 7): Misspelled isNan(mark), should be isNaN(mark).
// Error 8 (grade.js, Line 8-15): Misplaced curly braces and alert messages between isNaN and range check.
// Error 9 (grade.js, Line 13): Used '&&' instead of '||' in (mark < 0 || mark > 100).
// Error 10 (grade.js, Line 17): Missing '=' in mark = parseInt(mark).
// Error 11 (grade.js, Line 23): Missing closing parenthesis ')' in else if (mark >= 50).
// Error 12 (grade.js, Line 24): Grade "c" was lowercase instead of "C".
// Error 13 (grade.js, Line 26): Missing '=' in grade = "F".
// Error 14 (grade.js, Line 28-30): Typo getElementByID (should be getElementById), missing quotes around " got grade ", and British spelling style.colour (should be style.color).
// Error 15 (grade.js, Line 37 & 40): Loop started at i = 1 (missing grade A) and "</table>" was closed inside the loop.
// Error 16 (grade.js, Line 42): Typo .innerHtml instead of .innerHTML.
// =========================================================================

// Validates form inputs, calculates grade, applies color, and displays timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Validate empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Part 2 Extension: Validate empty mark field
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Validate numeric input
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    mark = parseInt(mark);

    // Validate mark range (0 to 100)
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and set corresponding text color
    let grade;
    let resultEl = document.getElementById("result");

    if (mark >= 80) {
        grade = "A";
        resultEl.style.color = "green";
    } else if (mark >= 65) {
        grade = "B";
        resultEl.style.color = "green";
    } else if (mark >= 50) {
        grade = "C";
        resultEl.style.color = "orange";
    } else {
        grade = "F";
        resultEl.style.color = "red";
    }

    // Display grade result and current date/time
    resultEl.innerHTML = name + " got grade " + grade;
    document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

    // Return false so the form does not refresh the page
    return false;
}

// Part 2 Extension: Generates a random whole number from 0 to 100 into the mark input
function generateRandomMark() {
    let randomMark = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomMark;
}

// Generates and displays the full grade reference table (A, B, C, F)
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

    // Loop starts at 0 to include all four grades
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}