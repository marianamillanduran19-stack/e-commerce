// Main JavaScript functionality

// Toggle mobile menu
function toggleMenu() {
    const nav = document.getElementById('mainNav');
    const overlay = document.getElementById('overlay');
    nav.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    userMenu.classList.toggle('active');
}

// Open search modal
document.querySelector('.search-btn')?.addEventListener('click', () => {
    const searchModal = document.getElementById('searchModal');
    searchModal.classList.add('active');
    document.getElementById('searchInput')?.focus();
});

// Close search modal
function closeSearch() {
    const searchModal = document.getElementById('searchModal');
    searchModal.classList.remove('active');
}

// Close all modals and sidebars
function closeAll() {
    const nav = document.getElementById('mainNav');
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    const userMenu = document.getElementById('userMenu');
    
    nav?.classList.remove('active');
    cartSidebar?.classList.remove('active');
    overlay?.classList.remove('active');
    userMenu?.classList.remove('active');
}

// Cookie notice
document.addEventListener('DOMContentLoaded', () => {
    const cookieNotice = document.getElementById('cookieNotice');
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    
    if (!cookiesAccepted && cookieNotice) {
        setTimeout(() => {
            cookieNotice.classList.add('active');
        }, 1000);
    }
});

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const cookieNotice = document.getElementById('cookieNotice');
    cookieNotice.classList.remove('active');
}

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
            closeAll();
        }
    });
});

// Close user menu when clicking outside
document.addEventListener('click', (e) => {
    const userMenu = document.getElementById('userMenu');
    const userBtn = document.querySelector('.user-btn');
    
    if (userMenu && !userMenu.contains(e.target) && !userBtn.contains(e.target)) {
        userMenu.classList.remove('active');
    }
});

// Lazy loading images optimization
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance optimization: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
const handleResize = debounce(() => {
    if (window.innerWidth > 768) {
        closeAll();
    }
}, 250);

window.addEventListener('resize', handleResize);

// Prevent body scroll when cart or menu is open
function updateBodyScroll() {
    const cartSidebar = document.getElementById('cartSidebar');
    const nav = document.getElementById('mainNav');
    
    if (cartSidebar?.classList.contains('active') || nav?.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// Add mutation observer to watch for class changes
const observer = new MutationObserver(updateBodyScroll);
const cartSidebar = document.getElementById('cartSidebar');
const nav = document.getElementById('mainNav');

if (cartSidebar) {
    observer.observe(cartSidebar, { attributes: true, attributeFilter: ['class'] });
}
if (nav) {
    observer.observe(nav, { attributes: true, attributeFilter: ['class'] });
}
