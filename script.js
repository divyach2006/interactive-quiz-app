// Questions array
let questions = [

{
question: "Which language is used for web development?",
options: ["HTML", "Python", "C++", "Java"],
correct: "HTML"
},

{
question: "Which language is used for AI and Machine Learning?",
options: [ "HTML", "CSS","Python", "JavaScript"],
correct: "Python"
},

{
question: "What does CPU stand for?",
options: ["Central Processing Unit", "Computer Personal Unit", "Central Print Unit", "Control Processing Unit"],
correct: "Central Processing Unit"
},

{
question: "Which device is used to display output?",
options: [ "Keyboard", "Mouse", "CPU" ,"Monitor"],
correct: "Monitor"
},

{
question: "Which language runs in a web browser?",
options: ["C++","JavaScript", "Python", "Java", ],
correct: "JavaScript"
},

{
question: "What does RAM stand for?",
options: [ "Read Access Memory", "Run Access Memory","Random Access Memory", "Real Access Memory"],
correct: "Random Access Memory"
},

{
question: "Which symbol is used for comments in JavaScript?",
options: [ "##", "/*","//", "<!--"],
correct: "//"
},

{
question: "Which company developed Java?",
options: [ "Microsoft", "Google", "Apple","Sun Microsystems"],
correct: "Sun Microsystems"
},

{
question: "Which part of computer is called brain?",
options: ["CPU", "RAM", "Monitor", "Keyboard"],
correct: "CPU"
},

{
question: "Which language is used to style web pages?",
options: ["CSS", "HTML", "Python", "Java"],
correct: "CSS"
}

];

// variables
let currentQuestion = 0;
let score = 0;
let timeLeft = 25;
let timer;

// Timer function OUTSIDE
function startTimer()
{
    document.getElementById("timer").innerText =
    "Time left: " + timeLeft;
   
    timer = setInterval(function()
    {
         timeLeft--;

        document.getElementById("timer").innerText =
        "Time left: " + timeLeft;

        if(timeLeft <= 0)
        {
            clearInterval(timer);

            document.getElementById("question").innerText =
            "Time's up! Quiz Completed";

            document.getElementById("options").innerHTML = "";

            


        }

    }, 1000);
}

//function QuizApp() {
//  document.querySelector(".welcome-container").style.display = "none";
 // document.getElementById("quizPage").style.display = "block";
 // startTimer();
//loadQuestion();
//}
 
function QuizApp(){

document.querySelector(".welcome-container").classList.add("hidden");

document.getElementById("quizPage").style.display = "block";

startTimer();
loadQuestion();

}


// loadQuestion function separate
function loadQuestion()
{
    document.getElementById("question").innerText =
    questions[currentQuestion].question;

document.getElementById("progressText").innerText =
"Question " + (currentQuestion + 1) + " / " + questions.length;

let progress =
((currentQuestion + 1) / questions.length) * 100;

document.getElementById("progressFill").style.width =
progress + "%";

    let optionsContainer =
    document.getElementById("options");

    optionsContainer.innerHTML = "";

    questions[currentQuestion].options.forEach(function(option)
    {
        let button =
        document.createElement("button");

        button.innerText = option;

        button.onclick = function()
        {
            checkAnswer(option);
        };

        optionsContainer.appendChild(button);
    });
}




function checkAnswer(answer)
{
    if(answer === questions[currentQuestion].correct)
    {
        score++;
        document.getElementById("result").innerText =
        "Correct Answer";
    }
    else
    {
        document.getElementById("result").innerText =
        "Wrong Answer";
    }

    document.getElementById("score").innerText =
"Final Score: " + score + " / " + questions.length;

    // Next question after 1 second
if(currentQuestion < questions.length - 1)
{
    setTimeout(nextQuestion, 1000);
}
else
{
    clearInterval(timer);
}
}

// next question function
function nextQuestion()
{
    currentQuestion++;

    if(currentQuestion < questions.length) 
    {
        loadQuestion();
        document.getElementById("result").innerText = "";
    }
    else
    {
        document.getElementById("question").innerText =
        "Quiz Completed";

        document.getElementById("result").innerText = "";

     document.getElementById("timerBox").style.display = "none";

        document.getElementById("result").innerText =
      "Final Score: " + score + " / " + questions.length;
    }
}

// load first question automatically
loadQuestion();
 
function restartQuiz()
{
    currentQuestion = 0;
    score = 0;
    timeLeft=25;

    clearInterval(timer);
    startTimer();

document.getElementById("timerBox").style.display = "block";
    
    document.getElementById("score").innerText = "";
    document.getElementById("result").innerText = "";

    loadQuestion();
}

// start quiz


function showResult() {
    document.getElementById("question").style.display = "none";
    document.getElementById("answers").style.display = "none";
    document.getElementById("nextBtn").style.display = "none";

    document.getElementById("result").innerText = 
        "Quiz Completed! Final Score: " + score + " / " + questions.length;
}