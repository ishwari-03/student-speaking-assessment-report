
fetch("data.json")
  .then(response => response.json()) 
  .then(data => {
    displayReport(data);
  })
  .catch(error => {
    console.error("Error loading data:", error);
  });


function displayReport(data) {
 
  document.getElementById("sname").textContent =
    "Student: " + data.studentName;

 
  document.getElementById("overall-score").textContent =
    data.overallScore;

  const feedbackText = document.getElementById("feedback-text");
  feedbackText.textContent = getFeedback(data.overallScore);

  
  const skillsContainer = document.getElementById("skills-container");
  skillsContainer.innerHTML = ""; 

  for (let skill in data.skills) {
    const score = data.skills[skill];

    const skillDiv = document.createElement("div");
    skillDiv.className = "skill-item";

    const percentage = (score / 9) * 100;

    skillDiv.innerHTML = `
    <div class="skill-header">
    <span>${capitalize(skill)}</span>
    <span>${score} / 9</span>
    </div>
    <div class="progress-bar">
    <div class="progress-fill" style="width: ${percentage}%"></div>
    </div>
   `;


    skillsContainer.appendChild(skillDiv);
  }
  renderChart(data.skills);

}

function getFeedback(score){
    if(score>=8){
        return "Excellent performance with strong communication.";
    }else if (score >= 6){
        return "Good performance with minor inaccuracies.";
    }else{
        return "Needs improvement.";
    }
}

//chart

function renderChart(skills) {
  const labels = Object.keys(skills).map(capitalize);
  const scores = Object.values(skills);

  const ctx = document.getElementById("scoreChart").getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Skill Scores",
          data: scores,
          backgroundColor: "rgba(242, 161, 179)"
        }
      ]
    },
    options: {
      scales: {
        y: {
          min: 0,
          max: 9,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}



function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
