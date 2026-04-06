let subjectsData = [];


function formatTime(hoursDecimal) {
    let hours = Math.floor(hoursDecimal);
    let minutes = Math.round((hoursDecimal - hours) * 60);

    if (minutes === 60) {
        hours += 1;
        minutes = 0;
    }

    if (hours === 0) return `${minutes} min`;
    if (minutes === 0) return `${hours} hr`;

    return `${hours} hr ${minutes} min`;
}

function nextStep(stepNumber) {
    document.querySelectorAll(".step").forEach(step => {
        step.style.display = "none";
    });
    document.getElementById("step" + stepNumber).style.display = "block";
}

function generateSubjects() {

    let count = parseInt(document.getElementById("subjectCount").value);
    let container = document.getElementById("subjectsContainer");
    container.innerHTML = "";

    if (!count || count <= 0) {
        alert("Enter valid number of subjects");
        return;
    }

    for (let i = 1; i <= count; i++) {
        container.innerHTML += `
            <h3>Subject ${i}</h3>
            <input type="text" id="subName${i}" placeholder="Subject Name"><br>

            <label>Subject Difficulty:</label>
            <select id="subDiff${i}">
                <option value="1">Easy</option>
                <option value="2">Medium</option>
                <option value="3">Hard</option>
            </select><br>

            <label>Your Difficulty:</label>
            <select id="yourDiff${i}">
                <option value="1">Easy</option>
                <option value="2">Medium</option>
                <option value="3">Hard</option>
            </select><br><hr>
        `;
    }
}

function generatePlan() {

    let studyHoursPerDay = parseFloat(document.getElementById("studyHours").value);
    let examDateValue = document.getElementById("examDate").value;

    if (!studyHoursPerDay || studyHoursPerDay <= 0) {
        alert("Please enter valid study hours.");
        return;
    }

    if (!examDateValue) {
        alert("Please select exam date.");
        return;
    }

    let examDate = new Date(examDateValue);
    let today = new Date();

    let timeDiff = examDate - today;
    let daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    if (daysLeft <= 0) {
        alert("Exam date must be in the future!");
        return;
    }

    let subjectCount = parseInt(document.getElementById("subjectCount").value);
    let subjects = [];
    let totalWeight = 0;

    for (let i = 1; i <= subjectCount; i++) {

        let name = document.getElementById(`subName${i}`).value;
        let subDiff = parseInt(document.getElementById(`subDiff${i}`).value);
        let yourDiff = parseInt(document.getElementById(`yourDiff${i}`).value);

        if (!name) {
            alert("Please fill all subject names.");
            return;
        }

        let weight = subDiff + yourDiff;
        totalWeight += weight;

        subjects.push({
            name: name,
            weight: weight
        });
    }

    let revisionDays = Math.floor(daysLeft * 0.2);
    let studyDays = daysLeft - revisionDays;

    // Calculate daily hours distribution
    subjects.forEach(sub => {
        sub.dailyHours = (sub.weight / totalWeight) * studyHoursPerDay;
    });

    // 🔥 TABLE START
    let resultHTML = `<h2>📅 AI Study Timetable</h2>`;
    resultHTML += `<p>Total Days: ${daysLeft} | Study Days: ${studyDays} | Revision Days: ${revisionDays}</p>`;

    resultHTML += `<table border="1" style="margin:auto; border-collapse:collapse; width:80%;">`;

    // Table Header
    resultHTML += `<tr style="background:#4CAF50; color:white;">
                        <th>Day</th>`;

    subjects.forEach(sub => {
        resultHTML += `<th>${sub.name}</th>`;
    });

    resultHTML += `</tr>`;

    // Study Days Rows
    for (let day = 1; day <= studyDays; day++) {
        resultHTML += `<tr>
                        <td><b>Day ${day}</b></td>`;

        subjects.forEach(sub => {
            resultHTML += `<td>${formatTime(sub.dailyHours)}</td>`;
        });

        resultHTML += `</tr>`;
    }

    // Revision Rows
    for (let day = studyDays + 1; day <= daysLeft; day++) {
        resultHTML += `<tr style="background:#ffe0e0;">
                        <td><b>Day ${day}</b></td>
                        <td colspan="${subjects.length}">Revision (All Subjects)</td>
                      </tr>`;
    }

    resultHTML += `</table>`;

    document.querySelectorAll(".step").forEach(step => {
        step.style.display = "none";
    });

    document.getElementById("result").innerHTML = resultHTML;
}