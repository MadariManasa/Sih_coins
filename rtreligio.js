// Function to check answers
function checkAnswers() {
    let correctAnswers = {
        q1: "A", // Article 25
        q2: "B", // Article 26
        q3: "C"  // Article 27
    };

    let userAnswers = {
        q1: document.querySelector('input[name="q1"]:checked') ? document.querySelector('input[name="q1"]:checked').value : null,
        q2: document.querySelector('input[name="q2"]:checked') ? document.querySelector('input[name="q2"]:checked').value : null,
        q3: document.querySelector('input[name="q3"]:checked') ? document.querySelector('input[name="q3"]:checked').value : null,
    };

    let resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    if (userAnswers.q1 === correctAnswers.q1 && userAnswers.q2 === correctAnswers.q2 && userAnswers.q3 === correctAnswers.q3) {
        resultDiv.innerHTML = "Correct answer!";
        resultDiv.style.color = "green";
    } else {
        let feedback = "Incorrect answers:<br>";
        if (userAnswers.q1 !== correctAnswers.q1) {
            feedback += "Q1: The correct answer is Article 25<br>";
        }
        if (userAnswers.q2 !== correctAnswers.q2) {
            feedback += "Q2: The correct answer is Article 26<br>";
        }
        if (userAnswers.q3 !== correctAnswers.q3) {
            feedback += "Q3: The correct answer is Article 27<br>";
        }
        resultDiv.innerHTML = feedback;
        resultDiv.style.color = "red";
    }
}
