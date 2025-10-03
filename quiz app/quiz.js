
const QUIZ_SECTIONS = {
  htmlcss: [
    {question: "Which HTML tag defines an unordered list?", answers:{a:"<ul>", b:"<ol>", c:"<li>", d:"<menu>"}, correct_answer:"a"},
    {question: "CSS stands for?", answers:{a:"Cascading Style Sheets", b:"Creative Style Syntax", c:"Computer Styling System", d:"Code Styling Sheets"}, correct_answer:"a"},
    {question: "Which CSS property changes text color?", answers:{a:"font-color", b:"text-color", c:"color", d:"style-color"}, correct_answer:"c"},
    {question: "Which HTML tag adds an image?", answers:{a:"<img>", b:"<src>", c:"<image>", d:"<picture>"}, correct_answer:"a"},
    {question: "What does <br> do?", answers:{a:"Line break", b:"Bold", c:"New paragraph", d:"Bullet"}, correct_answer:"a"},
    {question: "Which property is used for background color?", answers:{a:"bg-color", b:"background", c:"background-color", d:"color-bg"}, correct_answer:"c"},
    {question: "Which HTML tag creates a hyperlink?", answers:{a:"<a>", b:"<link>", c:"<href>", d:"<url>"}, correct_answer:"a"},
    {question: "Which CSS property sets the font size?", answers:{a:"font-size", b:"text-size", c:"size", d:"font"}, correct_answer:"a"},
    {question: "Which HTML attribute specifies alternate text for an image?", answers:{a:"title", b:"alt", c:"name", d:"src"}, correct_answer:"b"},
    {question: "Which CSS property controls spacing between lines?", answers:{a:"letter-spacing", b:"line-height", c:"word-spacing", d:"text-height"}, correct_answer:"b"}
  ],
  java: [
    {question: "Which keyword is used to create a class in Java?", answers:{a:"define", b:"class", c:"struct", d:"new"}, correct_answer:"b"},
    {question: "Which is the correct file extension for Java?", answers:{a:".jav", b:".java", c:".jv", d:".class"}, correct_answer:"b"},
    {question: "Which method is the entry point in Java?", answers:{a:"init()", b:"start()", c:"main()", d:"run()"}, correct_answer:"c"},
    {question: "Which of these is NOT a Java primitive type?", answers:{a:"int", b:"boolean", c:"String", d:"char"}, correct_answer:"c"},
    {question: "Java is:", answers:{a:"Compiled only", b:"Interpreted only", c:"Both compiled and interpreted", d:"None"}, correct_answer:"c"},
    {question: "Which keyword is used for inheritance in Java?", answers:{a:"inherits", b:"extends", c:"super", d:"this"}, correct_answer:"b"},
    {question: "Which package contains the Scanner class?", answers:{a:"java.util", b:"java.io", c:"java.lang", d:"java.text"}, correct_answer:"a"},
    {question: "Which access modifier makes variables visible only within the same class?", answers:{a:"private", b:"protected", c:"public", d:"default"}, correct_answer:"a"},
    {question: "Which operator is used for comparison in Java?", answers:{a:"=", b:"==", c:"!=", d:"equals"}, correct_answer:"b"},
    {question: "Which keyword creates an object in Java?", answers:{a:"object", b:"create", c:"new", d:"class"}, correct_answer:"c"}
  ],
  python: [
    {question: "Which symbol is used for comments in Python?", answers:{a:"//", b:"#", c:"/* */", d:"--"}, correct_answer:"b"},
    {question: "What is the output of type(3.0)?", answers:{a:"int", b:"float", c:"double", d:"decimal"}, correct_answer:"b"},
    {question: "Which keyword defines a function?", answers:{a:"func", b:"function", c:"def", d:"define"}, correct_answer:"c"},
    {question: "Which of these is a valid list?", answers:{a:"{1,2,3}", b:"[1,2,3]", c:"(1,2,3)", d:"<1,2,3>"}, correct_answer:"b"},
    {question: "Which library is used for data analysis?", answers:{a:"numpy", b:"pandas", c:"tkinter", d:"matplotlib"}, correct_answer:"b"},
    {question: "Which keyword is used to handle exceptions?", answers:{a:"catch", b:"try", c:"except", d:"error"}, correct_answer:"c"},
    {question: "What does len([1,2,3]) return?", answers:{a:"2", b:"3", c:"4", d:"Error"}, correct_answer:"b"},
    {question: "Which operator is used for exponentiation in Python?", answers:{a:"^", b:"**", c:"pow", d:"exp"}, correct_answer:"b"},
    {question: "Which built-in type is immutable?", answers:{a:"list", b:"dict", c:"tuple", d:"set"}, correct_answer:"c"},
    {question: "Which keyword is used to import a module?", answers:{a:"use", b:"import", c:"include", d:"require"}, correct_answer:"b"}
  ]
};


const introEl = document.querySelector("#intro");
const sectionBtns = document.querySelectorAll(".quiz-section-btn");
const questionWrapperEl = document.querySelector("main");
const questionMarkersEl = document.querySelector("#question-markers");
const questionTitleEl = document.querySelector("#question-title");
const questionEl = document.querySelector("#question-wrapper");
const answerTpl = document.querySelector("#tpl-answer");
const nextBtn = document.querySelector("#next-question-btn");
const scoreDialog = document.querySelector("#end-dialog");
const scoreDisplay = scoreDialog.querySelector("#total-correct-answers");
const restartBtn = document.querySelector("#restart-btn");
const currentQuestionNumEl = document.querySelector("#question-num");


let currentQuestionIndex = 0;
let score = 0;
let selectedSection = "htmlcss";
let shuffledQuestions = [];
let markers = [];

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestionMarkers(total) {
  questionMarkersEl.innerHTML = "";
  markers = [];
  for (let i = 0; i < total; i++) {
    const marker = document.createElement("span");
    marker.className = "flex-1 h-2 rounded bg-slate-600 transition-colors duration-300";
    questionMarkersEl.append(marker);
    markers.push(marker);
  }
}

function renderQuestion(idx) {
  questionEl.innerHTML = "";
  nextBtn.disabled = true;

  const q = shuffledQuestions[idx];
  if (!q) return;

  questionTitleEl.innerText = q.question;
  currentQuestionNumEl.innerText = idx + 1;

  nextBtn.innerText = (idx === shuffledQuestions.length - 1) ? "Finish" : "Next";

  Object.entries(q.answers).forEach(([key, val]) => {
    const ansEl = answerTpl.content.cloneNode(true);
    const input = ansEl.querySelector("input");
    const label = ansEl.querySelector("label");

    input.id = "ans-" + key;
    input.value = key;
    input.name = "answer";
    label.setAttribute("for", input.id);
    label.innerText = val;

    input.addEventListener("change", () => {
      nextBtn.disabled = false;
      const correct = q.correct_answer;

      document.querySelectorAll("input[name=answer]").forEach(i => {
        const lbl = document.querySelector(`label[for=${i.id}]`);
        i.disabled = true;

        if (i.value === correct) lbl.classList.add("bg-green-600", "text-white");
        if (i.checked && i.value !== correct) lbl.classList.add("bg-red-600", "text-white");
      });

      const selected = document.querySelector("input[name=answer]:checked").value;
      if (selected === correct) {
        markers[currentQuestionIndex].classList.replace("bg-slate-600", "bg-green-500");
        score++;
      } else {
        markers[currentQuestionIndex].classList.replace("bg-slate-600", "bg-red-500");
      }
    });

    questionEl.appendChild(ansEl);
  });
}

sectionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    selectedSection = btn.dataset.section;
    currentQuestionIndex = 0;
    score = 0;
    shuffledQuestions = shuffleArray([...QUIZ_SECTIONS[selectedSection]]);

    document.querySelector("#questions-total").innerText = shuffledQuestions.length;
    document.querySelector("#total-questions").innerText = shuffledQuestions.length;

    introEl.classList.add("scale-0");
    setTimeout(() => {
      questionWrapperEl.classList.remove("scale-0");
      renderQuestionMarkers(shuffledQuestions.length);
      renderQuestion(currentQuestionIndex);
    }, 500);
  });
});

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    renderQuestion(currentQuestionIndex);
  } else {
    scoreDisplay.innerText = score;
    scoreDialog.classList.remove("scale-0");
    scoreDialog.showModal();
  }
});

restartBtn.addEventListener("click", () => {
  score = 0;
  currentQuestionIndex = 0;
  shuffledQuestions = shuffleArray([...QUIZ_SECTIONS[selectedSection]]);
  scoreDialog.close();
  scoreDialog.classList.add("scale-0");
  renderQuestionMarkers(shuffledQuestions.length);
  renderQuestion(currentQuestionIndex);
});
