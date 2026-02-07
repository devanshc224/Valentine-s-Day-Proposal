document.getElementById('generateBtn').addEventListener('click', function() {
    const yourName = document.getElementById('yourName').value.trim();
    if (yourName === '') {
        alert('Please enter your name!');
        return;
    }
    
    // Set messages with timed reveals (Valentine's themed)
    document.getElementById('message1').textContent = `💖 Happy Valentine's Day, ${yourName}! 💖`;
    document.getElementById('message2').textContent = 'In a world full of hearts, you\'re the one that makes mine beat faster.';
    document.getElementById('message3').textContent = 'Will you be my valentine, my love someone, my forever? With chocolates and kisses, let\'s make memories together.';
    
    document.getElementById('proposal').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('buttons').classList.remove('hidden');
        startNoMovementTimer(); // Start the 10-second timer for "No" movement
    }, 3000); // Show buttons after animation
});

// Function to move the "No" button randomly
function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    
    // Random position within the container
    const maxX = containerRect.width - noBtn.offsetWidth;
    const maxY = containerRect.height - noBtn.offsetHeight;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Timer for 10 seconds of "No" movement
function startNoMovementTimer() {
    // Move "No" on hover or click for 10 seconds
    document.getElementById('noBtn').addEventListener('mouseover', moveNoButton);
    document.getElementById('noBtn').addEventListener('click', moveNoButton);
    
    setTimeout(() => {
        // After 10 seconds, stop movement and trigger suggestions
        document.getElementById('noBtn').removeEventListener('mouseover', moveNoButton);
        document.getElementById('noBtn').removeEventListener('click', moveNoButton);
        document.getElementById('noBtn').style.position = 'static'; // Stop moving
        
        setTimeout(() => { // 2-second delay before starting suggestions
            const suggestions = [
                'Think again—here\'s why you should say Yes: Hearts symbolize love, and you\'re my favorite beat! 💖',
                'Another reason: Adventures await with you as my valentine. Let\'s make sweet memories! 🍫',
                'One more: Your smile lights up my world. Say Yes and let\'s celebrate love! 😊',
                'Plus, every great romance starts with a Yes. Don\'t miss ours! 💕',
                'Final thought: I\'ll cherish you forever. Click Yes and let the magic begin! ✨'
            ];
            
            let index = 0;
            const interval = setInterval(() => {
                if (index < suggestions.length) {
                    document.getElementById('responseMessage').textContent = suggestions[index];
                    document.getElementById('responseMessage').classList.add('suggestion-fade'); // Add fade animation
                    document.getElementById('response').classList.remove('hidden');
                    index++;
                } else {
                    clearInterval(interval);
                    // After all suggestions, emphasize "Yes"
                    setTimeout(() => {
                        document.getElementById('responseMessage').textContent = 'Still not convinced? Here\'s the ultimate reason: I promise endless love and laughter. Say Yes! 💖';
                        document.getElementById('noBtn').style.display = 'none'; // Hide "No" to force "Yes"
                    }, 1000); // Extra delay for emphasis
                }
            }, 1500); // 1.5-second interval between suggestions for staggered animation
        }, 2000);
    }, 10000); // 10 seconds
}

document.getElementById('yesBtn').addEventListener('click', function() {
    document.getElementById('responseMessage').textContent = 'Yay! 🎉 You said Yes! Let\'s celebrate with hearts and romance. What\'s next? 💕 #ValentinesDay #YesToLove';
    document.getElementById('response').classList.remove('hidden');
    document.getElementById('buttons').classList.add('hidden'); // Hide buttons after choice
});