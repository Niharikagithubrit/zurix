// Marketing Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = 'var(--shadow-md)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }
});

const menuBtn = document.querySelector('.menu_btn');
const navMain = document.querySelector('.nav-main');

// menu button click → toggle
menuBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    navMain.classList.toggle('show');
});

// nav ke andar click → kuch na ho
navMain.addEventListener('click', function (e) {
    e.stopPropagation();
});

// kahin bhi bahar click → close
document.addEventListener('click', function () {
    if (navMain.classList.contains('show')) {
        navMain.classList.remove('show');
    }
});



// Select all nav items
const navItems = document.querySelectorAll('.nav-item');

// Add click event listener to each nav item
navItems.forEach(item => {
    item.addEventListener('click', function() {
        // Toggle the active class on the nav item
        this.classList.toggle('active');

        // Optional: Close other dropdowns if you want only one dropdown open at a time
        navItems.forEach(otherItem => {
            if (otherItem !== this) {
                otherItem.classList.remove('active');
            }
        });
    });
});

