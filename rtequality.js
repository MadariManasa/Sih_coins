function nextSlide() {
    const feeling = document.getElementById('userFeeling').value;
    if (feeling) {
        document.getElementById('feeling-note').innerHTML = "Let's learn it! 😊";
        setTimeout(() => {
            document.getElementById('slide1').style.display = 'none';
            document.getElementById('slide2').style.display = 'block';
        }, 2000); // Wait 2 seconds before moving to the next slide
    } else {
        alert('Please enter your thoughts before proceeding.');
    }
}

// Function to handle quiz submission and popup
function submitQuiz() {
    const correctAnswers = {
        question1: 'B',
        question2: 'B',
        question3: 'B'
    };

    let score = 0;
    let feedback = "";

    const userAnswers = {
        question1: document.querySelector('input[name="question1"]:checked')?.value,
        question2: document.querySelector('input[name="question2"]:checked')?.value,
        question3: document.querySelector('input[name="question3"]:checked')?.value
    };

    for (let question in correctAnswers) {
        if (userAnswers[question] === correctAnswers[question]) {
            score++;
        } else {
            feedback += `Incorrect answer for ${question.replace('question', 'Question ')}. The correct answer is ${correctAnswers[question]}.<br>`;
        }
    }

    if (score === 3) {
        showPopup('All answers are correct! Well done!', 'correct-popup');
    } else {
        showPopup(`Incorrect answers!<br>${feedback}`, 'incorrect-popup');
    }
}

// Function to display popup message
function showPopup(message, statusClass) {
    const popup = document.createElement('div');
    popup.className = `popup ${statusClass} show`;
    popup.innerHTML = `<p>${message}</p>`;
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
        popup.remove();
    }, 5000); // Show popup for 5 seconds
}
