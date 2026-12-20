// Student records stored as an array of objects.
const students = [
  { name: "Aarav Sharma", marks: 92, class: "10th A", address: "Andheri, Mumbai" },
  { name: "Ananya Patel", marks: 88, class: "10th B", address: "Thane, Maharashtra" },
  { name: "Rohan Mehta", marks: 76, class: "9th A", address: "Dadar, Mumbai" },
  { name: "Isha Desai", marks: 95, class: "10th A", address: "Navi Mumbai" },
  { name: "Kabir Shah", marks: 81, class: "9th B", address: "Borivali, Mumbai" },
  { name: "Meera Joshi", marks: 90, class: "10th C", address: "Kalyan, Maharashtra" },
  { name: "Vivaan Rao", marks: 69, class: "8th A", address: "Pune, Maharashtra" },
  { name: "Sara Khan", marks: 85, class: "9th A", address: "Kurla, Mumbai" },
  { name: "Arjun Nair", marks: 73, class: "8th B", address: "Ghatkopar, Mumbai" }
];

const studentGrid = document.getElementById("studentGrid");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

// Create and display student cards from the given array.
function populateStudents(studentList) {
  studentGrid.innerHTML = "";

  studentList.forEach((student) => {
    const card = document.createElement("article");
    card.className = "student-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = student.name.charAt(0).toUpperCase();

    const identity = document.createElement("div");
    const name = document.createElement("h2");
    name.className = "student-name";
    name.textContent = student.name;

    const studentClass = document.createElement("p");
    studentClass.className = "student-class";
    studentClass.textContent = `Class ${student.class}`;

    identity.append(name, studentClass);
    top.append(avatar, identity);

    const divider = document.createElement("div");
    divider.className = "card-divider";

    const marks = document.createElement("div");
    marks.className = "detail";
    const marksLabel = document.createElement("span");
    marksLabel.textContent = "Marks";
    const marksValue = document.createElement("strong");
    marksValue.className = "marks-pill";
    marksValue.textContent = `${student.marks} / 100`;
    marks.append(marksLabel, marksValue);

    const address = document.createElement("div");
    address.className = "detail";
    const addressLabel = document.createElement("span");
    addressLabel.textContent = "Address";
    const addressValue = document.createElement("strong");
    addressValue.textContent = student.address;
    address.append(addressLabel, addressValue);

    card.append(top, divider, marks, address);
    studentGrid.appendChild(card);
  });

  resultCount.textContent = `Showing ${studentList.length} of ${students.length} students`;
  emptyMessage.hidden = studentList.length !== 0;
}

// Filter students by name as the user types.
function filterStudents() {
  const searchText = searchInput.value.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchText)
  );
  populateStudents(filteredStudents);
}

searchInput.addEventListener("input", filterStudents);
clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  filterStudents();
  searchInput.focus();
});

// Show all students when the page first loads.
populateStudents(students);
