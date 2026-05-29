// Respostas corretas do quiz
const correctAnswers = {
    q1: 'b',
    q2: 'c',
    q3: 'b',
    q4: 'b',
    q5: 'b'
};

// Função para verificar o quiz
function checkQuiz() {
    let score = 0;

    // Verificar cada resposta
    for (let question in correctAnswers) {
        const userAnswer = document.querySelector(`input[name="${question}"]:checked`);
        
        if (!userAnswer) {
            alert(`Por favor, responda a pergunta ${question.substring(1)}`);
            return;
        }

        if (userAnswer.value === correctAnswers[question]) {
            score++;
        }
    }

    // Mostrar resultado
    displayResult(score);
}

// Função para exibir o resultado
function displayResult(score) {
    const resultDiv = document.getElementById('result');
    const scoreText = document.getElementById('score');
    const feedbackText = document.getElementById('feedback');
    const quizForm = document.getElementById('quizForm');

    // Mostrar pontuação
    scoreText.innerText = `Você acertou ${score} de 5 perguntas!`;

    // Feedback baseado na pontuação (Desafio Extra)
    if (score === 5) {
        feedbackText.innerText = '🌟 Excelente!';
    } else if (score === 3 || score === 4) {
        feedbackText.innerText = '👍 Muito bom!';
    } else {
        feedbackText.innerText = '📚 Continue praticando!';
    }

    // Mostrar resultado e esconder formulário
    resultDiv.classList.remove('hidden');
    quizForm.style.display = 'none';
}

// Função para resetar o quiz
function resetQuiz() {
    document.getElementById('quizForm').reset();
    document.getElementById('result').classList.add('hidden');
    document.getElementById('quizForm').style.display = 'block';
}

// Event listener para o botão Responder
document.getElementById('submitBtn').addEventListener('click', checkQuiz);
