// JavaScript Document
// أقسام المشاريع والجوائز
const btnProjects = document.getElementById("btnProjects");
const btnAwards = document.getElementById("btnAwards");
const projectsSection = document.getElementById("projectsSection");
const awardsSection = document.getElementById("awardsSection");

btnProjects.onclick = () => {
    projectsSection.classList.remove("hidden");
    awardsSection.classList.add("hidden");
};

btnAwards.onclick = () => {
    awardsSection.classList.remove("hidden");
    projectsSection.classList.add("hidden");
};
