const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.querySelector('.container');

// Sound effect (optional, browser policy dependent, keeping it silent for now)

const moveButton = (e) => {
    if (e && e.type === 'touchstart') e.preventDefault();

    // 1. Move No button
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate new position within window bounds
    const maxX = window.innerWidth - btnRect.width;
    const maxY = window.innerHeight - btnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'fixed'; // Change to fixed to move freely
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    // 2. Make Yes button bigger
    let currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    let newSize = currentSize * 1.2; // Increase by 20%
    if (newSize < 100) { // Cap it reasonably
        yesBtn.style.fontSize = newSize + 'px';
        yesBtn.style.padding = (parseFloat(window.getComputedStyle(yesBtn).paddingTop) * 1.1) + 'px ' + (parseFloat(window.getComputedStyle(yesBtn).paddingRight) * 1.1) + 'px';
    }
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton);

yesBtn.addEventListener('click', () => {
    fetch('/response', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ response: 'Yes' }),
    })
        .then(response => response.json())
        .then(data => {
            window.location.href = '/yes';
        })
        .catch((error) => {
            console.error('Error:', error);
            window.location.href = '/yes'; // Redirect anyway
        });
});
