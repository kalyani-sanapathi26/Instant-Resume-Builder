// Show Form Section
function showForm() {

    document.querySelector(".welcome-section").style.display = "none";

    document.getElementById("formSection").style.display = "block";
}

// Generate Resume
function generateResume() {

    // Get Values
    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let education = document.getElementById("education").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("experience").value;
    let projects = document.getElementById("projects").value;
    let linkedin = document.getElementById("linkedin").value;
    let github = document.getElementById("github").value;

    // Set Resume Preview
    document.getElementById("previewName").innerText = name;
    document.getElementById("previewRole").innerText = role;
    document.getElementById("previewEducation").innerText = education;
    document.getElementById("previewSkills").innerText = skills;
    document.getElementById("previewExperience").innerText = experience;
    document.getElementById("previewProjects").innerText = projects;

    // LinkedIn
    document.getElementById("previewLinkedin").href = linkedin;

    // GitHub
    document.getElementById("previewGithub").href = github;
}

// Download Resume
function downloadResume() {
    window.print();
}

// Image Upload Preview
document.getElementById("imageInput").addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function(e) {

            document.getElementById("previewImage").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});