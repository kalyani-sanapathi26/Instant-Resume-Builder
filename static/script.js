document.addEventListener("DOMContentLoaded", () => {
  // helper to get value or placeholder
  function val(id) {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function updatePreview() {
    const resumePreview = document.getElementById("resumePreview");
    if (resumePreview) {
      resumePreview.classList.add("fade-in");
      setTimeout(() => resumePreview.classList.remove("fade-in"), 350);
    }

    // Personal
    const name = val("name") || "Your Name";
    const headline = val("headline") || "Your headline / role";
    const email = val("email");
    const phone = val("phone");
    const linkedin = val("linkedin");
    const github = val("github");

    document.getElementById("outName").textContent = name;
    document.getElementById("outHeadline").textContent = headline;

    const outEmail = document.getElementById("outEmail");
    const outPhone = document.getElementById("outPhone");
    const outLinkedIn = document.getElementById("outLinkedIn");
    const outGitHub = document.getElementById("outGitHub");
    const sepPhone = document.getElementById("sepPhone");
    const sepLinkedIn = document.getElementById("sepLinkedIn");
    const sepGitHub = document.getElementById("sepGitHub");

    // Email
    if (email) {
      outEmail.textContent = email;
      outEmail.style.display = "inline";
    } else {
      outEmail.textContent = "Email";
      outEmail.style.display = "inline";
    }

    // Phone
    if (phone) {
      outPhone.textContent = phone;
      outPhone.style.display = "inline";
      sepPhone.style.display = "inline";
    } else {
      outPhone.textContent = "";
      outPhone.style.display = "none";
      sepPhone.style.display = "none";
    }

    // LinkedIn
    if (linkedin) {
      outLinkedIn.textContent = "LinkedIn";
      outLinkedIn.href = linkedin.startsWith("http") ? linkedin : "https://" + linkedin;
      outLinkedIn.style.display = "inline";
      sepLinkedIn.style.display = "inline";
    } else {
      outLinkedIn.href = "#";
      outLinkedIn.style.display = "none";
      sepLinkedIn.style.display = "none";
    }

    // GitHub
    if (github) {
      outGitHub.textContent = "GitHub";
      outGitHub.href = github.startsWith("http") ? github : "https://" + github;
      outGitHub.style.display = "inline";
      sepGitHub.style.display = "inline";
    } else {
      outGitHub.href = "#";
      outGitHub.style.display = "none";
      sepGitHub.style.display = "none";
    }

    // Summary
    const summary = val("summary");
    document.getElementById("outSummary").textContent =
      summary ||
      "Write 2–3 lines summary about your skills, interests and what you are looking for.";

    // Education
    const college = val("college") || "College Name";
    const degree = val("degree") || "Degree";
    const gradYear = val("gradYear") || "Year";
    const educationDetails =
      val("educationDetails") || "CGPA, coursework etc.";

    document.getElementById("outCollege").textContent = college;
    document.getElementById("outDegreeYear").textContent =
      degree + " • " + gradYear;
    document.getElementById("outEducationDetails").textContent =
      educationDetails;

    // Project
    const projectTitle = val("projectTitle") || "Project Title";
    const projectTech = val("projectTech") || "Tech stack";
    const projectDesc = val("projectDesc") || "Project description";

    document.getElementById("outProjectTitle").textContent = projectTitle;
    document.getElementById("outProjectTech").textContent = projectTech;
    document.getElementById("outProjectDesc").textContent = projectDesc;

    // Experience
    const company = val("companyName") || "Company Name";
    const role = val("jobRole") || "Job Role";
    const years = val("experienceYears") || "X Years";
    const jobDesc = val("jobDesc") || "Description";

    document.getElementById("outCompanyName").textContent = company;
    document.getElementById("outJobRole").textContent = role + " • " + years;
    document.getElementById("outJobDesc").textContent = jobDesc;

    // Skills
    const skills = val("skills");
    const skillsList = document.getElementById("outSkillsList");
    skillsList.innerHTML = "";
    if (skills) {
      skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((skill) => {
          const li = document.createElement("li");
          li.textContent = skill;
          skillsList.appendChild(li);
        });
    } else {
      skillsList.innerHTML = "<li>Skill 1</li><li>Skill 2</li>";
    }

    // Achievements
    const achievements = val("achievements");
    const achievementsList = document.getElementById("outAchievementsList");
    achievementsList.innerHTML = "";
    if (achievements) {
      achievements
        .split("\n")
        .map((a) => a.trim())
        .filter(Boolean)
        .forEach((ach) => {
          const li = document.createElement("li");
          li.textContent = ach;
          achievementsList.appendChild(li);
        });
    } else {
      achievementsList.innerHTML =
        "<li>Achievement 1</li><li>Achievement 2</li>";
    }

    // Declaration
    const declaration =
      val("declaration") ||
      "I hereby declare that the above-mentioned information is true to the best of my knowledge.";
    document.getElementById("outDeclaration").textContent = declaration;
  }

  // INPUT LISTENERS
  const inputIds = [
    "name",
    "headline",
    "email",
    "phone",
    "linkedin",
    "github",
    "college",
    "degree",
    "gradYear",
    "educationDetails",
    "projectTitle",
    "projectTech",
    "projectDesc",
    "companyName",
    "jobRole",
    "experienceYears",
    "jobDesc",
    "skills",
    "achievements",
    "summary",
    "declaration",
  ];

  inputIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", updatePreview);
    }
  });

  // FRESHER vs EMPLOYEE
  document
    .querySelectorAll("input[name='profileType']")
    .forEach((radio) => {
      radio.addEventListener("change", function () {
        const type = this.value;
        if (type === "fresher") {
          document.getElementById("experienceSection").style.display = "none";
          document.getElementById("outExperienceSection").style.display = "none";
        } else {
          document.getElementById("experienceSection").style.display = "block";
          document.getElementById("outExperienceSection").style.display = "block";
        }
      });
    });

  // PHOTO UPLOAD (preview + save)
  const photoInput = document.getElementById("photo");
  const outPhoto = document.getElementById("outPhoto");

  function setPhoto(src) {
    if (src) {
      outPhoto.src = src;
      outPhoto.style.display = "block";
    } else {
      outPhoto.src = "";
      outPhoto.style.display = "none";
    }
  }

  if (photoInput) {
    photoInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        setPhoto(dataUrl);
        // store separately
        localStorage.setItem("resumePhoto", dataUrl);
      };
      reader.readAsDataURL(file);
    });
  }

  // SAVE & LOAD (localStorage)
  const saveBtn = document.getElementById("saveBtn");
  const clearBtn = document.getElementById("clearBtn");

  function collectData() {
    const data = {};
    inputIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) data[id] = el.value;
    });

    const profileType = document.querySelector(
      "input[name='profileType']:checked"
    );
    data.profileType = profileType ? profileType.value : "fresher";

    return data;
  }

  function fillFromData(data) {
    if (!data) return;
    inputIds.forEach((id) => {
      if (data[id] !== undefined) {
        const el = document.getElementById(id);
        if (el) el.value = data[id];
      }
    });

    // profile type
    if (data.profileType) {
      const radio = document.querySelector(
        `input[name='profileType'][value='${data.profileType}']`
      );
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event("change"));
      }
    }

    const savedPhoto = localStorage.getItem("resumePhoto");
    if (savedPhoto) {
      setPhoto(savedPhoto);
    }

    updatePreview();
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const data = collectData();
      localStorage.setItem("resumeData", JSON.stringify(data));
      alert("Resume saved on this browser ✅");
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem("resumeData");
      localStorage.removeItem("resumePhoto");
      alert("Saved resume cleared ❌");
    });
  }

  // LOAD SAVED DATA IF ANY
  const saved = localStorage.getItem("resumeData");
  if (saved) {
    try {
      fillFromData(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to parse saved resume:", e);
      updatePreview();
    }
  } else {
    updatePreview();
  }

  // WELCOME SCREEN
  const welcomeScreen = document.getElementById("welcomeScreen");
  const startBtn = document.getElementById("startBtn");
  if (startBtn && welcomeScreen) {
    startBtn.addEventListener("click", () => {
      welcomeScreen.style.display = "none";
    });
  }

  // PDF download placeholder
  const downloadBtn = document.getElementById("downloadBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", function () {
      alert(
        "PDF download feature will be added later using html2pdf.js or similar library."
      );
    });
  }
});