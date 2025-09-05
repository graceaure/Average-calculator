function calculateAverage() {
    let sum = 0;
    let grades = [];
  
    for (let i = 1; i <= 5; i++) {
      let num = parseFloat(prompt("Enter grade " + i + ":"));
      if (isNaN(num)) {
        alert("Invalid input. Please enter numbers only.");
        return;
      }
      grades.push(num);
      sum += num;
    }
  
    // Log each grade to the console
    grades.forEach((grade, index) => {
      console.log(`Grade ${index + 1}: ${grade}`);
    });
  
    let ave = sum / 5;
    console.log(`Average: ${ave.toFixed(2)}`);
  
    let resultText = "Average: " + ave.toFixed(2);
    let iconSpan = document.createElement("span");
    iconSpan.classList.add("icon");
  
    if (ave >= 75) {
      resultText += " - Passed";
      iconSpan.textContent = "✅";
      iconSpan.style.color = "green";
      document.getElementById("result").style.color = "green";
    } else {
      resultText += " - Failed";
      iconSpan.textContent = "❌";
      iconSpan.style.color = "red";
      document.getElementById("result").style.color = "red";
    }
  
    let resultElem = document.getElementById("result");
    resultElem.textContent = resultText + " ";
    resultElem.appendChild(iconSpan);
  }