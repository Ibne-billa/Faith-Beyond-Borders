// Page Loader Logic
window.addEventListener('load', () => {
    const loader = document.querySelector('#loader-wrapper');
    setTimeout(() => {
        loader.classList.add('loader-hidden');
    }, 500); 
});

// Mobile Menu Toggle
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
    
    // Prevent background scrolling when menu is open
    if (menuLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'initial';
    }
});

// Closing menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('is-active');
        menuLinks.classList.remove('active');
        document.body.style.overflow = 'initial';
    });
});

// Counter Animation logic
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const updateCount = () => {
                const current = +counter.innerText;
                const increment = target / 80;
                if (current < target) {
                    counter.innerText = (current + increment).toFixed(2);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
            observer.unobserve(counter);
        }
    });
}, { threshold: 0.7 });

counters.forEach(c => counterObserver.observe(c));

// Navbar Transparency and Text Color
window.addEventListener('scroll', () => {
    const navInner = document.querySelector('.nav-inner');
    const links = document.querySelectorAll('.nav-links a');
    const bars = document.querySelectorAll('.bar');

    if (window.scrollY > 80) {
        navInner.style.background = "rgba(255, 255, 255, 0.88)";
        navInner.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
        links.forEach(l => { l.style.color = "#000"; l.style.textShadow = "none"; });
        bars.forEach(b => b.style.backgroundColor = "#000");
    } else {
        navInner.style.background = "rgba(255, 255, 255, 0.15)";
        navInner.style.boxShadow = "none";
        links.forEach(l => { l.style.color = "#fff"; l.style.textShadow = "1px 1px 3px rgba(0,0,0,0.4)"; });
        bars.forEach(b => b.style.backgroundColor = "#fff");
    }
});