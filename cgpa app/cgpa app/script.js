let currentSubjects = [];
let semesters = JSON.parse(localStorage.getItem("semesters")) || [];

function addSubject() {
  const name = subjectName.value;
  const grade = parseInt(document.getElementById("grade").value);
  const credits = parseInt(document.getElementById("credits").value);

  if (!name || !credits) return alert("Fill all fields");

  currentSubjects.push({ name, grade, credits });
  subjectName.value = "";
  credits.value = "";
  displaySubjects();
}

function displaySubjects() {
  subjectList.innerHTML = "";
  currentSubjects.forEach((sub, i) => {
    subjectList.innerHTML += `
      <p>${sub.name} - GP: ${sub.grade} - Credits: ${sub.credits}
      <button class="danger" onclick="removeSubject(${i})">X</button></p>`;
  });
}

function removeSubject(i) {
  currentSubjects.splice(i, 1);
  displaySubjects();
}

function saveSemester() {
  if (!currentSubjects.length) return alert("Add subjects first");

  let totalC = 0, totalP = 0;
  currentSubjects.forEach(s => {
    totalC += s.credits;
    totalP += s.credits * s.grade;
  });

  let sgpa = (totalP / totalC).toFixed(2);
  semesters.push({ subjects: currentSubjects, sgpa });
  localStorage.setItem("semesters", JSON.stringify(semesters));
  currentSubjects = [];
  displaySubjects();
  displaySemesters();
}

function deleteSemester(i) {
  semesters.splice(i, 1);
  localStorage.setItem("semesters", JSON.stringify(semesters));
  displaySemesters();
}

function displaySemesters() {
  semesterList.innerHTML = "";
  let total = 0;

  semesters.forEach((sem, i) => {
    total += parseFloat(sem.sgpa);
    semesterList.innerHTML += `
      <div class="semester-box">
        Semester ${i+1} SGPA: <b>${sem.sgpa}</b>
        <button class="danger" onclick="deleteSemester(${i})">Delete</button>
      </div>`;
  });

  if (semesters.length) {
    let cgpa = (total / semesters.length).toFixed(2);
    cgpaResult.innerHTML = `
      Final CGPA: ${cgpa}<br>
      Percentage: ${(cgpa * 9.5).toFixed(1)}%`;
  } else {
    cgpaResult.innerHTML = "";
  }
}

document.getElementById("darkToggle").onclick = () =>
  document.body.classList.toggle("dark");

function downloadResult() {
  html2canvas(document.getElementById("captureArea")).then(canvas => {
    const link = document.createElement("a");
    link.download = "cgpa-result.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}

displaySemesters();
