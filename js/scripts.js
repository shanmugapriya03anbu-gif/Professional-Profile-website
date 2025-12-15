// Toggle Menu Script
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-x'); // Changes hamburger to X
    navbar.classList.toggle('active'); // Shows/hides menu
};

// Close menu when clicking a link (optional improvement for mobile)
let navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('fa-x');
        navbar.classList.remove('active');
    };
});