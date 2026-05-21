document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navButtons = document.getElementById('navButtons');
    if (menuToggle && navLinks && navButtons) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            navButtons.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        });
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                navButtons.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
    const header = document.querySelector('.navbar-container');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        updateActiveLink();
    });
    const sections = document.querySelectorAll('section, footer');
    const navLinkItems = document.querySelectorAll('.nav-links a');
    function updateActiveLink() {
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; 
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinkItems.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}` || (currentSectionId === 'footer' && href === '#bantuan')) {
                link.classList.add('active');
            }
        });
    }
    const btnCopyCode = document.getElementById('btnCopyCode');
    const toast = document.getElementById('toast');
    if (btnCopyCode) {
        btnCopyCode.addEventListener('click', () => {
            const codeToCopy = "LAUNDRYFREE2026";
            navigator.clipboard.writeText(codeToCopy).then(() => {
                showToast("Kode promo berhasil disalin!");
                btnCopyCode.style.transform = 'scale(0.85)';
                setTimeout(() => {
                    btnCopyCode.style.transform = 'scale(1)';
                }, 150);
            }).catch(err => {
                console.error("Gagal menyalin kode: ", err);
                fallbackCopyText(codeToCopy);
            });
        });
    }
    function fallbackCopyText(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";  
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast("Kode promo berhasil disalin!");
        } catch (err) {
            console.error('Fallback gagal menyalin: ', err);
        }
        document.body.removeChild(textArea);
    }
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    const animElements = [
        ...document.querySelectorAll('.feature-item'),
        ...document.querySelectorAll('.card'),
        document.querySelector('.features-bar'),
        document.querySelector('.section-header'),
        document.querySelector('.promo-container')
    ];
    animElements.forEach((el, index) => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.05}s, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.05}s`;
        }
    });
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                observer.unobserve(el); 
            }
        });
    }, observerOptions);
    animElements.forEach(el => {
        if (el) observer.observe(el);
    });
});
