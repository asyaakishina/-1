const questionsByLevel = {
  easy: [
    { text: "Выберите правильный вариант множественного числа: cat →", options: ["cats", "cates", "catss"], answer: "cats" },
    { text: "Как будет 'большой' на английском?", options: ["big", "small", "long"], answer: "big" },
    { text: "Выберите правильный цвет: red — ...", options: ["красный", "синий", "зелёный"], answer: "красный" },
    { text: "Где находится мяч? The ball is ___ the table.", options: ["on", "in", "under"], answer: "on" },
    { text: "Что означает 'dog'?", options: ["кошка", "собака", "птица"], answer: "собака" }
  ],
  medium: [
    { text: "Выберите правильную форму глагола: They ___ football yesterday.", options: ["play", "played", "playing"], answer: "played" },
    { text: "Какое слово нужно поставить? She ___ a teacher.", options: ["is", "are", "am"], answer: "is" },
    { text: "Какой предлог подходит? I go to school ___ Monday.", options: ["in", "on", "at"], answer: "on" },
    { text: "Что означает 'more expensive'?", options: ["дороже", "самый дорогой", "дешевле"], answer: "дороже" },
    { text: "Выберите правильный перевод: Он любит читать книги.", options: ["He loves to read books.", "He love reading books.", "He reads this book already."], answer: "He loves to read books." }
  ],
  hard: [
    { text: "Выберите правильный перевод: Он уже прочитал эту книгу.", options: ["He already read this book.", "He has already read this book.", "He reads this book already."], answer: "He has already read this book." },
    { text: "Какое слово является прилагательным?", options: ["quickly", "run", "beautiful"], answer: "beautiful" },
    { text: "Расставьте слова в правильном порядке: does / she / where / live?", options: ["Where she does live?", "She does where live?", "Where does she live?"], answer: "Where does she live?" },
    { text: "Как будет 'ниже всех' на английском?", options: ["the lowest", "the shortest", "the worst"], answer: "the lowest" },
    { text: "Какая форма глагола? I have ___ it.", options: ["done", "do", "did"], answer: "done" }
  ],
  pro: [
    { text: "Переделайте в косвенную речь: He said, 'I can swim.'", options: ["He said he could swim.", "He said he can swim.", "He said that he can swims."], answer: "He said he could swim." },
    { text: "Выберите правильный фразовый глагол: Don't ___ your homework!", options: ["give up", "look for", "forget about"], answer: "forget about" },
    { text: "Что означает idiom 'break the ice'?", options: ["сломать лёд", "начать разговор", "испортить отношения"], answer: "начать разговор" },
    { text: "Какой тип условного предложения: If I were you, I would go.", options: ["Type 1", "Type 2", "Type 3"], answer: "Type 2" },
    { text: "Как написать предложение в страдательном залоге: People speak English here.", options: ["English is spoken here.", "English speaks here.", "English was spoken here."], answer: "English is spoken here." }
  ]
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let results = [];

function startTest() {
  const ageInput = document.getElementById("ageInput").value;
  const age = parseInt(ageInput);

  if (!age || age < 7 || age > 16) {
    alert("Введите корректный возраст от 7 до 16 лет!");
    return;
  }

  // Выбор уровня сложности
  if (age <= 9) {
    currentQuestions = questionsByLevel.easy;
  } else if (age <= 12) {
    currentQuestions = questionsByLevel.medium;
  } else if (age <= 14) {
    currentQuestions = questionsByLevel.hard;
  } else {
    currentQuestions = questionsByLevel.pro;
  }

  currentQuestionIndex = 0;
  results = [];
  document.getElementById("quizContainer").innerHTML = "";
  document.getElementById("quizContainer").classList.remove("hidden");
  document.getElementById("results").classList.add("hidden");

  showQuestion();
}

function showQuestion() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "";

  if (currentQuestionIndex >= currentQuestions.length) {
    showResults();
    return;
  }

  const q = currentQuestions[currentQuestionIndex];

  const div = document.createElement("div");
  div.className = "question";

  div.innerHTML = `<p><strong>${q.text}</strong></p>`;
  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    div.appendChild(btn);
    div.appendChild(document.createElement("br"));
  });

  container.appendChild(div);
}

function checkAnswer(selected) {
  const correct = currentQuestions[currentQuestionIndex].answer === selected;
  results.push({
    question: currentQuestions[currentQuestionIndex].text,
    userAnswer: selected,
    correctAnswer: currentQuestions[currentQuestionIndex].answer,
    correct
  });
  currentQuestionIndex++;
  showQuestion();
}

function showResults() {
  const container = document.getElementById("quizContainer");
  container.innerHTML = "<h3>Результаты:</h3>";

  let totalCorrect = 0;
  results.forEach(res => {
    container.innerHTML += `
      <p><strong>Вопрос:</strong> ${res.question}</p>
      <p class="${res.correct ? 'correct' : 'incorrect'}">
        Ваш ответ: ${res.userAnswer} 
        (${res.correct ? "✅ Верно" : `❌ Неверно (правильно: ${res.correctAnswer})`})
      </p>
    `;
    if (res.correct) totalCorrect++;
  });

  const percent = Math.round((totalCorrect / results.length) * 100);
  let level = "";

  if (percent >= 90) level = "Отличный уровень!";
  else if (percent >= 70) level = "Хороший уровень";
  else if (percent >= 50) level = "Удовлетворительный уровень";
  else level = "Нуждается в дополнительных занятиях";

  container.innerHTML += `<h4>Правильных ответов: ${totalCorrect} из ${results.length} (${percent}%)</h4>`;
  container.innerHTML += `<p><strong>Уровень знаний:</strong> ${level}</p>`;

  document.getElementById("results").classList.add("hidden");
}