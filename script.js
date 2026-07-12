const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

// Close the mobile nav when a link inside it is tapped
mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});

// Close the mobile nav when tapping outside of it
document.addEventListener('click', (e) => {
    const isClickInsideNav = mobileNav.contains(e.target);
    const isClickOnHamburger = hamburger.contains(e.target);

    if (mobileNav.classList.contains('active') && !isClickInsideNav && !isClickOnHamburger) {
        mobileNav.classList.remove('active');
    }
});

// Close mobile nav automatically if window is resized back to desktop width
window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) {
        mobileNav.classList.remove('active');
    }
});