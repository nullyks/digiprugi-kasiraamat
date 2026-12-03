for (const quiz of document.querySelectorAll(".quiz")) {
  const questions = [...quiz.querySelectorAll("fieldset")];
  const result = quiz.querySelector(".quiz-result");

  function clearFeedback() {
    result.textContent = "";
    for (const question of questions) {
      question.querySelector(".feedback").textContent = "";
    }
  }

  quiz.addEventListener("change", clearFeedback);
  quiz.addEventListener("reset", clearFeedback);
  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    let correctCount = 0;

    for (const question of questions) {
      const answer = question.querySelector("input:checked");
      const isCorrect = answer.value === question.dataset.answer;
      if (isCorrect) correctCount += 1;
      question.querySelector(".feedback").textContent =
        `${isCorrect ? "Õige." : "Seekord ei läinud täppi."} ${question.dataset.explanation}`;
    }

    result.textContent = `Õigeid vastuseid ${correctCount}/${questions.length}.`;
  });

  quiz.hidden = false;
}
