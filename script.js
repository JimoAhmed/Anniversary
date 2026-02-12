// Create floating hearts
function createHearts() {
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            let heart = document.createElement('div');
            heart.className = 'heart';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = Math.random() * 100 + 'vh';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.animationDuration = Math.random() * 6 + 5 + 's';
            heart.style.opacity = Math.random() * 0.4 + 0.2;
            let size = Math.random() * 15 + 12;
            heart.style.width = size + 'px';
            heart.style.height = size + 'px';
            document.body.appendChild(heart);
            
            // Remove heart after animation to prevent too many elements
            setTimeout(() => {
                heart.remove();
            }, 15000);
        }, i * 200);
    }
}

// Transition to scrapbook page
function enterScrapbook() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    setTimeout(() => {
        window.location.href = 'scrapbook.html';
    }, 600);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    createHearts();
    // Keep creating hearts every 8 seconds
    setInterval(createHearts, 8000);
});

// Add floating hearts on mouse move for extra magic
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) { // 10% chance on mouse move
        let heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = e.pageX + 'px';
        heart.style.top = e.pageY + 'px';
        heart.style.animation = 'float 3s ease-out';
        heart.style.opacity = '0.6';
        heart.style.width = heart.style.height = '15px';
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
});