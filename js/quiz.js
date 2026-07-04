var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var quiz_data = [
    {
        question: "What color is the sky?",
        answers_mode: 'one',
        answers: [
            { answer: "Blue", correct: true },
            { answer: "Green", correct: false },
            { answer: "Red", correct: false }
        ]
    },
    {
        question: "Which of these are programming languages?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Python", correct: true },
            { answer: "HTML", correct: false },
            { answer: "Rust", correct: true }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers_mode: 'one',
        answers: [
            { answer: "Earth", correct: false },
            { answer: "Mars", correct: true },
            { answer: "Venus", correct: false }
        ]
    },
    {
        question: "Which of the following are mammals?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Whale", correct: true },
            { answer: "Shark", correct: false },
            { answer: "Bat", correct: true }
        ]
    },
    {
        question: "What is 2 + 2?",
        answers_mode: 'one',
        answers: [
            { answer: "4", correct: true },
            { answer: "22", correct: false },
            { answer: "5", correct: false }
        ]
    },
    {
        question: "Which languages are used for frontend web development?",
        answers_mode: 'multiple',
        answers: [
            { answer: "HTML", correct: true },
            { answer: "CSS", correct: true },
            { answer: "Python", correct: false }
        ]
    },
    {
        question: "Which country has the Eiffel Tower?",
        answers_mode: 'one',
        answers: [
            { answer: "France", correct: true },
            { answer: "Germany", correct: false },
            { answer: "Italy", correct: false }
        ]
    },
    {
        question: "Which are JavaScript frameworks?",
        answers_mode: 'multiple',
        answers: [
            { answer: "React", correct: true },
            { answer: "Vue", correct: true },
            { answer: "Django", correct: false }
        ]
    },
    {
        question: "What is the capital of Poland?",
        answers_mode: 'one',
        answers: [
            { answer: "Warsaw", correct: true },
            { answer: "Krakow", correct: false },
            { answer: "Gdansk", correct: false }
        ]
    },
    {
        question: "Which of the following are fruits?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Apple", correct: true },
            { answer: "Potato", correct: false },
            { answer: "Banana", correct: true }
        ]
    },
    // 11–51 pytania
    {
        question: "Which of these are Linux distributions?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Ubuntu", correct: true },
            { answer: "Windows", correct: false },
            { answer: "Arch", correct: true }
        ]
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        answers_mode: 'one',
        answers: [
            { answer: "William Shakespeare", correct: true },
            { answer: "Charles Dickens", correct: false },
            { answer: "Jane Austen", correct: false }
        ]
    },
    {
        question: "Which animals can fly?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Bat", correct: true },
            { answer: "Penguin", correct: false },
            { answer: "Eagle", correct: true }
        ]
    },
    {
        question: "What is the boiling point of water?",
        answers_mode: 'one',
        answers: [
            { answer: "100°C", correct: true },
            { answer: "90°C", correct: false },
            { answer: "80°C", correct: false }
        ]
    },
    {
        question: "Which of these are planets?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Mars", correct: true },
            { answer: "Pluto", correct: false },
            { answer: "Jupiter", correct: true }
        ]
    },
    {
        question: "What is the currency of Japan?",
        answers_mode: 'one',
        answers: [
            { answer: "Yen", correct: true },
            { answer: "Won", correct: false },
            { answer: "Dollar", correct: false }
        ]
    },
    {
        question: "Which of these are operating systems?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Linux", correct: true },
            { answer: "Windows", correct: true },
            { answer: "Photoshop", correct: false }
        ]
    },
    {
        question: "What is the largest continent?",
        answers_mode: 'one',
        answers: [
            { answer: "Asia", correct: true },
            { answer: "Africa", correct: false },
            { answer: "Europe", correct: false }
        ]
    },
    {
        question: "Which of these are elements from the periodic table?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Hydrogen", correct: true },
            { answer: "Water", correct: false },
            { answer: "Oxygen", correct: true }
        ]
    },
    {
        question: "Which one is not a web browser?",
        answers_mode: 'one',
        answers: [
            { answer: "Chrome", correct: false },
            { answer: "Firefox", correct: false },
            { answer: "Windows Explorer", correct: true }
        ]
    },
    {
        question: "Which of these countries are in Europe?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Spain", correct: true },
            { answer: "Brazil", correct: false },
            { answer: "Germany", correct: true }
        ]
    },
    {
        question: "Who painted the Mona Lisa?",
        answers_mode: 'one',
        answers: [
            { answer: "Leonardo da Vinci", correct: true },
            { answer: "Pablo Picasso", correct: false },
            { answer: "Vincent van Gogh", correct: false }
        ]
    },
    {
        question: "Which programming languages are statically typed?",
        answers_mode: 'multiple',
        answers: [
            { answer: "TypeScript", correct: true },
            { answer: "Python", correct: false },
            { answer: "C++", correct: true }
        ]
    },
    {
        question: "What is the fastest land animal?",
        answers_mode: 'one',
        answers: [
            { answer: "Cheetah", correct: true },
            { answer: "Horse", correct: false },
            { answer: "Lion", correct: false }
        ]
    },
    {
        question: "Which countries are in North America?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Canada", correct: true },
            { answer: "Mexico", correct: true },
            { answer: "Peru", correct: false }
        ]
    },
    {
        question: "What is the main language spoken in Brazil?",
        answers_mode: 'one',
        answers: [
            { answer: "Portuguese", correct: true },
            { answer: "Spanish", correct: false },
            { answer: "French", correct: false }
        ]
    },
    {
        question: "Which of these are object-oriented programming languages?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Java", correct: true },
            { answer: "Python", correct: true },
            { answer: "SQL", correct: false }
        ]
    },
    {
        question: "Which device is used to input text?",
        answers_mode: 'one',
        answers: [
            { answer: "Keyboard", correct: true },
            { answer: "Monitor", correct: false },
            { answer: "Mouse", correct: false }
        ]
    },
    {
        question: "Which countries use the euro?",
        answers_mode: 'multiple',
        answers: [
            { answer: "Germany", correct: true },
            { answer: "Italy", correct: true },
            { answer: "Sweden", correct: false }
        ]
    },
    {
        question: "Who is known as the father of computers?",
        answers_mode: 'one',
        answers: [
            { answer: "Charles Babbage", correct: true },
            { answer: "Alan Turing", correct: false },
            { answer: "Bill Gates", correct: false }
        ]
    },
    {
        question: "Which of these are file formats?",
        answers_mode: 'multiple',
        answers: [
            { answer: ".png", correct: true },
            { answer: ".exe", correct: true },
            { answer: ".api", correct: false }
        ]
    },
    {
        question: "What is the chemical symbol for gold?",
        answers_mode: 'one',
        answers: [
            { answer: "Au", correct: true },
            { answer: "Ag", correct: false },
            { answer: "Gd", correct: false }
        ]
    }
];
function shuffle(array) {
    return __spreadArray([], array, true).sort(function () { return Math.random() - 0.5; });
}
var correct_count = 0;
var total_score = 0;
var current_question;
var current_question_index = 0;
var start_time = Date.now();
var timer_id;
function get_random_question() {
    return quiz_data[Math.floor(Math.random() * quiz_data.length)];
}
function render_current_question() {
    var container = document.getElementById('quiz-container');
    if (!container)
        return;
    container.innerHTML = '';
    current_question = get_random_question();
    current_question_index++;
    var question_div = document.createElement('div');
    question_div.className = 'question-block';
    var question_title = document.createElement('h3');
    question_title.textContent = current_question.question;
    question_div.appendChild(question_title);
    current_question.answers.forEach(function (ans, ans_index) {
        var label = document.createElement('label');
        var input = document.createElement('input');
        input.type = current_question.answers_mode === 'one' ? 'radio' : 'checkbox';
        input.name = "question_".concat(current_question_index);
        input.value = ans_index.toString();
        input.className = 'answer-input';
        input.addEventListener('change', function () {
            if (current_question.answers_mode === 'one') {
                next_question();
            }
        });
        label.appendChild(input);
        label.appendChild(document.createTextNode(ans.answer));
        question_div.appendChild(label);
    });
    if (current_question.answers_mode === 'multiple') {
        var submit_btn = document.createElement('button');
        submit_btn.textContent = 'Submit';
        submit_btn.id = 'submit-btn';
        submit_btn.addEventListener('click', next_question);
        question_div.appendChild(submit_btn);
    }
    container.appendChild(question_div);
    start_time = Date.now();
    reset_timer();
}
function check_current_question() {
    var selected_inputs = document.querySelectorAll("input[name=\"question_".concat(current_question_index, "\"]:checked"));
    var selected_indexes = Array.from(selected_inputs).map(function (input) { return parseInt(input.value); });
    var correct_indexes = current_question.answers
        .map(function (a, i) { return a.correct ? i : -1; })
        .filter(function (i) { return i !== -1; });
    var is_correct = current_question.answers_mode === 'one'
        ? selected_indexes.length === 1 && correct_indexes.includes(selected_indexes[0])
        : selected_indexes.length === correct_indexes.length &&
            selected_indexes.every(function (i) { return correct_indexes.includes(i); });
    if (is_correct) {
        correct_count++;
        var elapsed = Math.floor((Date.now() - start_time) / 1000);
        var points = Math.max((15 - elapsed) * 3, 0);
        total_score += points;
    }
}
function next_question() {
    clearTimeout(timer_id);
    check_current_question();
    update_score_display();
    render_current_question();
}
function reset_timer() {
    clearTimeout(timer_id);
    timer_id = setTimeout(function () {
        next_question();
    }, 15000);
}
function update_score_display() {
    var result_div = document.getElementById('result');
    if (result_div) {
        result_div.textContent = "\u2705 Correct: ".concat(correct_count, " | \uD83D\uDCAF Score: ").concat(total_score);
    }
}
document.addEventListener('DOMContentLoaded', function () {
    alert('Welcome. Sorry for an alert, but I want to say that this site was not optimised for mobile and is still under construction. Click okay.');
    render_current_question();
    update_score_display();
});
