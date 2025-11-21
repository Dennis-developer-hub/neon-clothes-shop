function toggleMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navbar = document.querySelector('.navbar');

    menuBtn.classList.toggle('open');
    navbar.classList.toggle('active');
}
