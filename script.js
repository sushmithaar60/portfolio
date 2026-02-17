// Scroll Animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// Add Project
function addProject() {
  const name = prompt("Enter Project Name:");
  const desc = prompt("Enter Project Description:");

  if(name && desc){
    const projectList = document.getElementById("project-list");

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <h3>${name}</h3>
      <p>${desc}</p>
      <button onclick="deleteProject(this)">Delete</button>
    `;

    projectList.appendChild(div);
  }
}

// Delete Project
function deleteProject(button) {
  button.parentElement.remove();
}

// Contact Form
function submitForm(event){
  event.preventDefault();
  alert("Thank you! Your message has been sent.");
}
