// Month data
const months = [
    { id: 'feb', name: 'February' },
    { id: 'mar', name: 'March' },
    { id: 'apr', name: 'April' },
    { id: 'may', name: 'May' },
    { id: 'jun', name: 'June' },
    { id: 'jul', name: 'July' },
    { id: 'aug', name: 'August' },
    { id: 'sep', name: 'September' },
    { id: 'oct', name: 'October' },
    { id: 'nov', name: 'November' },
    { id: 'dec', name: 'December' },
    { id: 'jan', name: 'January' }
];

let currentIndex = 0;

// DOM Elements
let prevBtn, nextBtn, currentMonthSpan, totalMonthsSpan;

// Initialize the scrapbook
function initScrapbook() {
    // Get DOM elements
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    currentMonthSpan = document.getElementById('currentMonth');
    totalMonthsSpan = document.getElementById('totalMonths');
    
    // Set total months
    totalMonthsSpan.textContent = months.length;
    
    // Add event listeners
    prevBtn.addEventListener('click', prevMonth);
    nextBtn.addEventListener('click', nextMonth);
    
    // Initialize with first month
    showMonth(currentIndex);
    
    // Add click events to all photos for lightbox
    document.querySelectorAll('.photo').forEach(photo => {
        photo.addEventListener('click', function() {
            openLightbox(this.src);
        });
    });
}

// Show specific month
function showMonth(index) {
    // Hide all months
    document.querySelectorAll('.month-page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected month
    const monthId = months[index].id;
    const monthElement = document.getElementById(monthId);
    if (monthElement) {
        monthElement.classList.add('active');
    }
    
    // Update indicator
    currentMonthSpan.textContent = index + 1;
    
    // Update button states
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === months.length - 1;
}

// Go to next month
function nextMonth() {
    if (currentIndex < months.length - 1) {
        currentIndex++;
        showMonth(currentIndex);
    }
}

// Go to previous month
function prevMonth() {
    if (currentIndex > 0) {
        currentIndex--;
        showMonth(currentIndex);
    }
}

// Lightbox functionality
function openLightbox(imageSrc) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('imageModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <span class="close-modal">&times;</span>
            <img class="modal-content" id="modalImage">
        `;
        document.body.appendChild(modal);
        
        // Add close event
        modal.querySelector('.close-modal').addEventListener('click', closeLightbox);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeLightbox();
            }
        });
    }
    
    // Set image and show modal
    document.getElementById('modalImage').src = imageSrc;
    modal.style.display = 'flex';
}

function closeLightbox() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        nextMonth();
    } else if (event.key === 'ArrowLeft') {
        prevMonth();
    } else if (event.key === 'Escape') {
        closeLightbox();
    }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initScrapbook);