function submitQuiz() {
    // Correct answers and explanations
    const answers = {
        q1: 'A',
        q2: 'A',
        q3: 'A'
    };
    
    const explanations = {
        q1: "Inadequate infrastructure was a significant challenge in implementing the RTE Act in rural areas, which often lacked the necessary facilities to support quality education.",
        q2: "Providing scholarships was one of the solutions implemented in Dharmapur to improve enrollment, as it helped address the financial barriers faced by families.",
        q3: "NGOs played a crucial role in addressing issues related to the RTE Act implementation by providing support and organizing community programs."
    };

    let score = 0;
    let resultHTML = "<h3>Results:</h3>";

    // Check answers
    for (let question in answers) {
        const selected = document.querySelector(`input[name=${question}]:checked`);
        if (selected) {
            if (selected.value === answers[question]) {
                score++;
                resultHTML += `<p>Question ${question.charAt(1)}: Correct - ${explanations[question]}</p>`;
            } else {
                resultHTML += `<p>Question ${question.charAt(1)}: Incorrect. Correct answer: ${answers[question]}. ${explanations[question]}</p>`;
            }
        } else {
            resultHTML += `<p>Question ${question.charAt(1)}: No answer selected. Correct answer: ${answers[question]}. ${explanations[question]}</p>`;
        }
    }

    // Display score
    resultHTML += `<p>Your score: ${score} / 3</p>`;
    document.getElementById('result').innerHTML = resultHTML;
}
