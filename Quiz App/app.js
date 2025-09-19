var questions = [
  {
    question: "HTML Stands for",
    option1: "Hyper Text Markup Language",
    option2: "Hyper Tech Markup Language",
    option3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language",
  },
  {
    question: "CSS Stands for",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which tag is used for most large heading",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Which tag is used to make element unique",
    option1: "id",
    option2: "class",
    option3: "label",
    corrAnswer: "id",
  },
  {
    question: "Any element assigned with id, can be get in css",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "CSS can be used with ______ methods",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3",
  },
  {
    question: "In JS variable types are ____________",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "3",
  },
  {
    question: "In array we can use key name and value",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "toFixed() is used to define length of decimal",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "push() method is used to add element in the start of array",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
];

var quesElement = document.getElementById("questions");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
var option3 = document.getElementById("option3");
var index = 0;
var score = 0;
var timer = document.getElementById("timer");
var min = 2;
var sec = 0;
var interval;
var userName = "";
var userRoll = "";

function askUserInfo() {
  Swal.fire({
    title: "Enter Your Info",
    html: `
      <input type="text" id="swalName" placeholder="Name" class="swal2-input">
      <input type="text" id="swalRoll" placeholder="Roll Number" class="swal2-input">
    `,
    confirmButtonText: "Start Quiz",
    customClass: {
      confirmButton: "my-gradient-btn",
      popup: "my-gradient-popup" 
    },
    focusConfirm: false,
    didOpen: () => {
      const confirmBtn = Swal.getConfirmButton();
      confirmBtn.disabled = true;

      const nameInput = document.getElementById("swalName");
      const rollInput = document.getElementById("swalRoll");

      function validateInputs() {
        const name = nameInput.value.trim();
        const roll = rollInput.value.trim();
        confirmBtn.disabled = !(name && roll);
      }

      nameInput.addEventListener("input", validateInputs);
      rollInput.addEventListener("input", validateInputs);
    },
    preConfirm: () => {
      const name = document.getElementById("swalName").value.trim();
      const roll = document.getElementById("swalRoll").value.trim();

      // Validation
      const nameRegex = /^[A-Za-z ]+$/;   
      const rollRegex = /^[0-9]+$/;     

      if (!name) {
        Swal.showValidationMessage("Please enter your name");
        return false;
      }
        if (!nameRegex.test(name)) {
        Swal.showValidationMessage(" Full Name can only contain letters (A-Z or a-z)");
        return false;
      }

      if (!roll) {
        Swal.showValidationMessage("Please enter your roll number");
        return false;
      }
        if (!rollRegex.test(roll)) {
        Swal.showValidationMessage(" Roll number must contain only numbers (0-9)");
        return false;
      }

      return { name, roll };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      userName = result.value.name;
      userRoll = result.value.roll;
      startQuiz();
    }
  });
}


function startQuiz() {
  document.getElementById("start-screen").classList.add("hide");
  document.getElementById("quiz-screen").classList.remove("hide");
  index = 0;
  score = 0;
  startTimer();
  loadQuestion();
}

function startTimer() {
  clearInterval(interval);
  min = 2;
  sec = 0;
  interval = setInterval(() => {
    timer.innerHTML = `${min} : ${sec < 10 ? '0' + sec : sec}`;
    sec--;
    if (sec < 0) {
      min--;
      sec = 59;
      if (min < 0) {
        clearInterval(interval);
        nextQuestion();
      }
    }
  }, 1000); 
}

function loadQuestion() {
  var q = questions[index];
  quesElement.innerText = q.question;
  option1.innerText = q.option1;
  option2.innerText = q.option2;
  option3.innerText = q.option3;
}

function nextQuestion() {
  var nextBtn = document.getElementById("button");
  var allOptions = document.getElementsByName("options");
  for (let i = 0; i < allOptions.length; i++) {
    if (allOptions[i].checked) {
      allOptions[i].checked = false;
      let selectedValue = allOptions[i].value;
      let selectedOption = questions[index][`option${selectedValue}`];
      if (selectedOption === questions[index].corrAnswer) {
        score++;
      }
    }
  }
  nextBtn.disabled = true;
  index++;
  if (index >= questions.length) {
    clearInterval(interval);
    showScore();
  } else {
    loadQuestion();
    startTimer();
  }
}

function showScore() {
  document.getElementById("quiz-screen").classList.add("hide");
  document.getElementById("score-screen").classList.remove("hide");
  var finalScore = (score / questions.length * 100).toFixed(2);

  Swal.fire({
    title: "Congratulations!",
    html: `<strong>${userName} (${userRoll})<br>Your Score is ${finalScore}%</strong>`,
    icon: "success",
    confirmButtonText: "Restart Quiz",
    confirmButtonColor: "#da6487",
    background: "linear-gradient(to right,rgb(221, 136, 169),rgb(178, 214, 238))",
    color: "#333",
  }).then(() => {
    restartQuiz();
  });
}

function restartQuiz() {
  document.getElementById("score-screen").classList.add("hide");
  document.getElementById("start-screen").classList.remove("hide");
}

function clicked() {
  document.getElementById("button").disabled = false;
}