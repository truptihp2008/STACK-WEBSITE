
/* =========================================
   STACK PLAYGROUND - JAVASCRIPT
========================================= */

const activityCards = document.getElementById("activitiesSection");
const workspace = document.getElementById("activityWorkspace");
const activityContent = document.getElementById("activityContent");
const activityProgress = document.getElementById("activityProgress");
const backButton = document.getElementById("backButton");

let currentActivity = "";
let currentQuestion = 0;
let activityScore = 0;
let activityFinished = false;
let timerInterval = null;
let timeLeft = 60;

let totalScore = Number(localStorage.getItem("stackTotalScore")) || 0;
let completedActivities = Number(localStorage.getItem("stackCompleted")) || 0;
let bestScore = Number(localStorage.getItem("stackBestScore")) || 0;

/* =========================================
   SCORE DASHBOARD
========================================= */

function updateDashboard() {
    document.getElementById("totalScore").textContent = totalScore;
    document.getElementById("completedActivities").textContent =
        completedActivities;
    document.getElementById("bestScore").textContent = bestScore;
}

updateDashboard();

/* =========================================
   QUESTION DATA - QUICK MCQ
========================================= */

const mcqQuestions = [
    {
        question: "Which principle does a stack follow?",
        options: ["FIFO", "LIFO", "Random Order", "Priority Order"],
        answer: 1,
        explanation:
            "A stack follows LIFO (Last In, First Out). The last inserted element is removed first."
    },
    {
        question: "Which operation inserts an element into a stack?",
        options: ["POP", "PEEK", "PUSH", "DISPLAY"],
        answer: 2,
        explanation:
            "PUSH inserts a new element at the top of the stack."
    },
    {
        question: "Which operation removes the top element?",
        options: ["PUSH", "POP", "PEEK", "SEARCH"],
        answer: 1,
        explanation:
            "POP removes the element currently at the top of the stack."
    },
    {
        question: "What does PEEK do?",
        options: [
            "Deletes all elements",
            "Adds a new element",
            "Displays the top element without removing it",
            "Sorts the stack"
        ],
        answer: 2,
        explanation:
            "PEEK returns or displays the top element without removing it."
    },
    {
        question: "What is stack underflow?",
        options: [
            "Pushing into a full stack",
            "Popping from an empty stack",
            "Displaying the stack",
            "Inserting an element"
        ],
        answer: 1,
        explanation:
            "Underflow occurs when a POP operation is attempted on an empty stack."
    }
];

/* =========================================
   QUESTION DATA - PREDICT OUTPUT
========================================= */

const outputQuestions = [
    {
        code: `#include <stdio.h>

int main() {
    int stack[3];
    int top = -1;

    stack[++top] = 10;
    stack[++top] = 20;
    stack[++top] = 30;

    printf("%d", stack[top]);

    return 0;
}`,
        question: "What will be the output?",
        options: ["10", "20", "30", "0"],
        answer: 2,
        explanation:
            "The top index points to the last inserted element, which is 30."
    },
    {
        code: `#include <stdio.h>

int main() {
    int stack[3] = {10, 20, 30};
    int top = 2;

    top--;

    printf("%d", stack[top]);

    return 0;
}`,
        question: "What will be the output?",
        options: ["10", "20", "30", "2"],
        answer: 1,
        explanation:
            "Initially top is 2. After top--, it becomes 1, so stack[1] is 20."
    },
    {
        code: `#include <stdio.h>

int main() {
    int stack[3] = {5, 10, 15};
    int top = 2;

    printf("%d", stack[top - 1]);

    return 0;
}`,
        question: "What will be the output?",
        options: ["5", "10", "15", "2"],
        answer: 1,
        explanation:
            "top is 2, so top - 1 is 1. The value at stack[1] is 10."
    }
];

/* =========================================
   QUESTION DATA - BEAT THE CLOCK
========================================= */

const clockQuestions = [
    {
        question: "What is the initial value of TOP in an empty stack?",
        options: ["0", "1", "-1", "NULL"],
        answer: 2,
        explanation:
            "TOP is initialized to -1 to indicate that the stack is empty."
    },
    {
        question: "Which operation displays the top element without removing it?",
        options: ["PUSH", "POP", "PEEK", "DELETE"],
        answer: 2,
        explanation:
            "PEEK displays or returns the top element without changing the stack."
    },
    {
        question: "A stack contains [5, 10, 15]. What happens after POP?",
        options: ["5 is removed", "10 is removed", "15 is removed", "All are removed"],
        answer: 2,
        explanation:
            "POP removes the most recently inserted element, which is 15."
    },
    {
        question: "What happens when PUSH is performed on a full stack?",
        options: ["Underflow", "Overflow", "Deletion", "Traversal"],
        answer: 1,
        explanation:
            "Stack overflow occurs when an element is pushed into a full stack."
    },
    {
        question: "Which principle is followed by a stack?",
        options: ["FIFO", "LIFO", "FILO only", "Random"],
        answer: 1,
        explanation:
            "LIFO means Last In, First Out. The newest element is removed first."
    },
    {
        question: "If TOP = 2, which array element is at the top?",
        options: ["stack[0]", "stack[1]", "stack[2]", "stack[3]"],
        answer: 2,
        explanation:
            "TOP stores the index of the current top element. Therefore, stack[2] is at the top."
    },
    {
        question: "What is the stack after PUSH 10, PUSH 20, POP?",
        options: ["[10]", "[20]", "[10, 20]", "[]"],
        answer: 0,
        explanation:
            "PUSH adds 10, then 20. POP removes 20, leaving [10]."
    },
    {
        question: "How do we check whether an array-based stack is empty?",
        options: [
            "top == MAX",
            "top == 0",
            "top == -1",
            "top == MAX - 1"
        ],
        answer: 2,
        explanation:
            "When TOP is -1, no elements are present in the stack."
    },
    {
        question: "What is the time complexity of a basic PUSH operation?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: 2,
        explanation:
            "PUSH takes constant time, O(1), because it inserts an element directly at the top."
    },
    {
        question: "A stack contains [10, 20, 30]. What remains after two POP operations?",
        options: ["[30]", "[20]", "[10]", "[]"],
        answer: 2,
        explanation:
            "The first POP removes 30, and the second POP removes 20. Only 10 remains."
    }
];

/* =========================================
   START AN ACTIVITY
========================================= */

document.querySelectorAll(".start-btn").forEach(button => {
    button.addEventListener("click", () => {
        startActivity(button.dataset.activity);
    });
});

function startActivity(activity) {
    clearInterval(timerInterval);

    currentActivity = activity;
    currentQuestion = 0;
    activityScore = 0;
    activityFinished = false;

    activityCards.hidden = true;
    workspace.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

    switch (activity) {
        case "mcq":
            renderMCQ();
            break;

        case "output":
            renderOutput();
            break;

        case "arrange":
            renderArrange();
            break;

        case "clock":
            startClock();
            break;

        case "error":
            renderError();
            break;
    }
}

/* =========================================
   BACK TO PLAYGROUND
========================================= */

backButton.addEventListener("click", () => {
    clearInterval(timerInterval);

    workspace.hidden = true;
    activityCards.hidden = false;

    activityContent.innerHTML = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================================
   COMMON RESULT FUNCTION
========================================= */

function finishActivity(message) {
    if (activityFinished) return;

    activityFinished = true;
    clearInterval(timerInterval);

    totalScore += activityScore;
    completedActivities++;

    bestScore = Math.max(bestScore, activityScore);

    localStorage.setItem("stackTotalScore", totalScore);
    localStorage.setItem("stackCompleted", completedActivities);
    localStorage.setItem("stackBestScore", bestScore);

    updateDashboard();

    activityProgress.textContent = "Activity completed";

    activityContent.innerHTML = `
        <div class="result-screen">
            <h2>Challenge Completed!</h2>
            <p>${message}</p>
            <h2>${activityScore} Points</h2>

            <button class="action-btn" id="playAgainButton">
                Play Again
            </button>

            <button class="action-btn" id="homeButton">
                Back to Playground
            </button>
        </div>
    `;

    document.getElementById("playAgainButton").addEventListener("click", () => {
        startActivity(currentActivity);
    });

    document.getElementById("homeButton").addEventListener("click", () => {
        backButton.click();
    });
}

/* =========================================
   COMMON QUESTION RENDERER
========================================= */

function renderQuestion(data, number, total, type) {
    activityContent.innerHTML = `
        <h2 class="activity-title">${type}</h2>

        <p class="activity-description">
            Select the correct answer and check your explanation.
        </p>

        <div class="question-card">

            <div class="question-number">
                QUESTION ${number + 1} OF ${total}
            </div>

            ${data.code ? `
                <div class="code-display">
                    <pre>${escapeHTML(data.code)}</pre>
                </div>
            ` : ""}

            <div class="question-text">
                ${data.question}
            </div>

            <div class="options-list">
                ${data.options.map((option, index) => `
                    <button class="option-btn" data-answer="${index}">
                        ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
                    </button>
                `).join("")}
            </div>

            <div class="feedback-box" id="feedbackBox" hidden>
                <p id="feedbackText"></p>

                <button class="action-btn next-btn" id="nextQuestionButton">
                    ${number === total - 1 ? "See Results" : "Next Question →"}
                </button>
            </div>

        </div>
    `;

    activityProgress.textContent =
        `Question ${number + 1} / ${total}`;

    document.querySelectorAll(".option-btn").forEach(button => {
        button.addEventListener("click", () => {
            if (activityFinished) return;

            const selected = Number(button.dataset.answer);
            const correct = selected === data.answer;

            document.querySelectorAll(".option-btn").forEach(option => {
                option.disabled = true;

                if (Number(option.dataset.answer) === data.answer) {
                    option.classList.add("correct");
                }
            });

            if (!correct) {
                button.classList.add("wrong");
            } else {
                activityScore += 10;
            }

            document.getElementById("feedbackText").textContent =
                (correct ? "Correct! " : "Not quite. ") + data.explanation;

            document.getElementById("feedbackBox").hidden = false;
        });
    });

    document.getElementById("nextQuestionButton").addEventListener("click", () => {
        if (currentQuestion < total - 1) {
            currentQuestion++;

            if (currentActivity === "mcq") {
                renderMCQ();
            } else if (currentActivity === "output") {
                renderOutput();
            } else if (currentActivity === "clock") {
                renderClockQuestion();
            }
        } else {
            finishActivity("You have completed all the questions. Keep practicing!");
        }
    });
}

/* =========================================
   ACTIVITY 1 - QUICK MCQ
========================================= */

function renderMCQ() {
    renderQuestion(
        mcqQuestions[currentQuestion],
        currentQuestion,
        mcqQuestions.length,
        "Quick MCQ Challenge"
    );
}

/* =========================================
   ACTIVITY 2 - PREDICT OUTPUT
========================================= */

function renderOutput() {
    renderQuestion(
        outputQuestions[currentQuestion],
        currentQuestion,
        outputQuestions.length,
        "Predict the Output"
    );
}

/* =========================================
   ACTIVITY 3 - ARRANGE OPERATIONS
========================================= */

const correctOrder = [
    "PUSH 10",
    "PUSH 30",
    "PUSH 20",
    "POP"
];

let arrangedOperations = [];

function renderArrange() {
    arrangedOperations = [
        "PUSH 10",
        "PUSH 20",
        "POP",
        "PUSH 30"
    ];

    activityProgress.textContent = "Arrange the operations";

    activityContent.innerHTML = `
        <h2 class="activity-title">Arrange Stack Operations</h2>

        <p class="activity-description">
            Arrange the operations in the correct order to get
            the final stack: [10, 30] with 30 at the top.
            Use the arrows to change their order.
        </p>

        <div class="arrange-layout">

            <div class="operation-list">
                <h3>Arrange These Operations</h3>
                <div id="operationItems"></div>
            </div>

            <div class="target-stack">
                <h3>Target Stack</h3>

                <div class="visual-stack">
                    <div class="stack-block">10</div>
                    <div class="stack-block">30</div>
                </div>

                <p>Bottom: 10 | Top: 30</p>
            </div>

        </div>

        <div class="arrange-controls">
            <button class="action-btn" id="checkArrange">
                Check Order
            </button>

            <button class="action-btn" id="resetArrange">
                Reset
            </button>
        </div>

        <div class="feedback-box" id="arrangeFeedback" hidden></div>
    `;

    drawOperations();

    document.getElementById("checkArrange").addEventListener("click", checkArrange);

    document.getElementById("resetArrange").addEventListener("click", renderArrange);
}

function drawOperations() {
    const container = document.getElementById("operationItems");

    container.innerHTML = arrangedOperations.map((operation, index) => `
        <div class="operation-item">
            <strong>${index + 1}. ${operation}</strong>

            <div>
                <button data-move="-1" data-index="${index}"
                    ${index === 0 ? "disabled" : ""}>↑</button>

                <button data-move="1" data-index="${index}"
                    ${index === arrangedOperations.length - 1 ? "disabled" : ""}>↓</button>
            </div>
        </div>
    `).join("");

    container.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            const move = Number(button.dataset.move);
            const newIndex = index + move;

            [
                arrangedOperations[index],
                arrangedOperations[newIndex]
            ] = [
                arrangedOperations[newIndex],
                arrangedOperations[index]
            ];

            drawOperations();
        });
    });
}

function checkArrange() {
    const isCorrect = arrangedOperations.every(
        (operation, index) => operation === correctOrder[index]
    );

    const feedback = document.getElementById("arrangeFeedback");
    feedback.hidden = false;

    if (isCorrect) {
        activityScore = 20;

        feedback.textContent =
            "Excellent! The operations produce the target stack [10, 30].";

        finishArrange();
    } else {
        feedback.textContent =
            "Not quite. Think about how each PUSH and POP changes the stack. Try again!";
    }
}

function finishArrange() {
    const feedback = document.getElementById("arrangeFeedback");

    feedback.textContent += " You earned 20 points.";

    const controls = document.querySelector(".arrange-controls");

    controls.innerHTML = `
        <button class="action-btn" id="arrangeResult">
            See Results
        </button>
    `;

    document.getElementById("arrangeResult").addEventListener("click", () => {
        finishActivity("You arranged all stack operations correctly!");
    });
}

/* =========================================
   ACTIVITY 4 - BEAT THE CLOCK
========================================= */

function startClock() {
    currentQuestion = 0;
    activityScore = 0;
    timeLeft = 60;
    activityFinished = false;

    renderClockQuestion();

    timerInterval = setInterval(() => {
        timeLeft--;

        const timer = document.getElementById("timerValue");

        if (timer) {
            timer.textContent = timeLeft;
        }

        if (timeLeft <= 0) {
            finishActivity("Time is up! Try again to improve your score.");
        }
    }, 1000);
}

function renderClockQuestion() {
    const question = clockQuestions[currentQuestion];

    renderQuestion(
        question,
        currentQuestion,
        clockQuestions.length,
        "Beat the Clock"
    );

    const title = document.querySelector(".activity-title");

    title.insertAdjacentHTML("afterend", `
        <div class="timer-display">
            <span id="timerValue">${timeLeft}</span>
            <span style="font-size:18px;">seconds</span>
        </div>

        <p class="timer-note">
            Answer all 10 questions before the timer reaches zero!
        </p>
    `);
}

/* =========================================
   ACTIVITY 5 - FIND THE ERROR
========================================= */

const errorLines = [
    "#include <stdio.h>",
    "",
    "#define MAX 5",
    "int stack[MAX];",
    "int top = -1;",
    "",
    "void push(int value) {",
    "    if (top == MAX) {",
    '        printf("Stack Overflow");',
    "        return;",
    "    }",
    "    stack[++top] = value;",
    "}"
];

function renderError() {
    activityProgress.textContent = "Find the incorrect line";

    activityContent.innerHTML = `
        <h2 class="activity-title">Find the Error</h2>

        <p class="activity-description">
            This PUSH function contains one logical error.
            Select the line that needs correction.
        </p>

        <div class="question-card">

            <div class="question-number">
                SELECT THE INCORRECT LINE
            </div>

            <div class="code-display" id="errorCode">
                ${errorLines.map((line, index) => `
                    <button class="code-line" data-line="${index}">
                        ${index + 1}. ${escapeHTML(line || " ")}
                    </button>
                `).join("")}
            </div>

            <button class="action-btn" id="checkError">
                Submit Answer
            </button>

            <div class="feedback-box" id="errorFeedback" hidden></div>

        </div>
    `;

    let selectedLine = -1;

    document.querySelectorAll(".code-line").forEach(button => {
        button.addEventListener("click", () => {
            if (activityFinished) return;

            document.querySelectorAll(".code-line").forEach(line => {
                line.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedLine = Number(button.dataset.line);
        });
    });

    document.getElementById("checkError").addEventListener("click", () => {
        if (activityFinished) return;

        const feedback = document.getElementById("errorFeedback");
        feedback.hidden = false;

        if (selectedLine === 7) {
            activityScore = 20;

            feedback.textContent =
                "Correct! Line 8 checks top == MAX, but the last valid index is MAX - 1. The condition should be top == MAX - 1.";

            document.getElementById("checkError").disabled = true;

            document.querySelectorAll(".code-line").forEach(line => {
                line.disabled = true;
            });

            const resultButton = document.createElement("button");
            resultButton.className = "action-btn next-btn";
            resultButton.textContent = "See Results";

            resultButton.addEventListener("click", () => {
                finishActivity("You identified the stack overflow condition!");
            });

            feedback.appendChild(resultButton);
        } else {
            feedback.textContent =
                "That's not the incorrect line. Check the condition that prevents inserting an element into a full stack.";
        }
    });
}

/* =========================================
   HTML ESCAPING FOR CODE
========================================= */

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}
