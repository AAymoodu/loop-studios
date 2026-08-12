/*-----------------------------------------------
    MOBILE NAV — open / close
-----------------------------------------------*/
const hamburger    = document.getElementById('hamburger');
const mobileNav    = document.getElementById('mobileNav');
const closeBtn     = document.getElementById('closeBtn');
const mobileOverlay = document.getElementById('mobileOverlay');

function openNav() {
    mobileNav.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeNav() {
    mobileNav.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', openNav);
closeBtn.addEventListener('click', closeNav);
mobileOverlay.addEventListener('click', closeNav);

// close on any mobile nav link click
document.querySelectorAll('.mobile-nav-links li').forEach(li => {
    li.addEventListener('click', closeNav);
});

// close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
});