/**
 * DentalTech Lab - Frontend Engine
 * Handles 3D interactions, SPA transitions, Slider, and dynamic content.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    init3DTilt();
    initServiceDetails();
    initSlider();
    initServiceCardToggle();
});

/**
 * Service Card Detail Toggle
 */
function initServiceCardToggle() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevenir que el click en el botón de navegación principal afecte el toggle interno
            // si el usuario prefiere la navegación SPA, pero aquí el usuario pidió toggle interno.
            const details = card.querySelector('.detalles-servicio');
            const icon = card.querySelector('.btn-text i');
            
            if (details) {
                const isVisible = details.style.display === 'block';
                details.style.display = isVisible ? 'none' : 'block';
                
                // Rotar el icono del chevron
                if (icon) {
                    icon.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(180deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            }
        });
    });
}

/**
 * Navigation & SPA-like Transitions
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            navigateTo(targetId);
        });
    });

    window.navigateTo = (sectionId) => {
        // Update Nav Links
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('data-section') === sectionId);
        });

        // Transition Sections
        sections.forEach(section => {
            if (section.id === sectionId) {
                section.style.display = 'block';
                setTimeout(() => {
                    section.classList.add('active');
                }, 50);
            } else {
                section.classList.remove('active');
                setTimeout(() => {
                    if (!section.classList.contains('active')) {
                        section.style.display = 'none';
                    }
                }, 500);
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
}

/**
 * 3D Tilt Effect Engine
 */
function init3DTilt() {
    const tiltElements = document.querySelectorAll('.tilt');
    const MAX_TILT = 10;

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const tiltX = (y - centerY) / centerY * MAX_TILT;
            const tiltY = (centerX - x) / centerX * MAX_TILT;
            
            el.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
}

/**
 * Technology Slider (Pasarela)
 */
function initSlider() {
    const track = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.slider-btn.next');
    const prevBtn = document.querySelector('.slider-btn.prev');
    
    let currentIndex = 0;

    function updateSlider() {
        const offset = currentIndex * -100;
        track.style.transform = `translateX(${offset}%)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
    });

    // Auto-play
    setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
    }, 8000);
}

/**
 * Service Details Management (permanece igual)
 */
// ... rest of the app.js code

/**
 * Service Details Management
 */
const serviceData = {
    fixed: {
        title: "Prótesis Fija de Alta Precisión",
        description: "Utilizamos escaneado intraoral y fresado robotizado para garantizar un ajuste pasivo perfecto.",
        features: ["Zirconio Multicapa", "Disilicato de Litio (E-Max)", "Puentes sobre Implantes", "Coronas Monolíticas"],
        image: "🧬"
    },
    flexible: {
        title: "Sistemas Flexibles Biocompatibles",
        description: "Prótesis de poliamida inyectada que ofrecen una flexibilidad óptima y una estética insuperable.",
        features: ["Retenedores Invisibles", "Material Hipoalergénico", "Resistencia al Impacto", "Ligereza Extrema"],
        image: "🛡️"
    },
    esthetic: {
        title: "Diseño de Sonrisa & Estética Digital",
        description: "Planificación digital 3D para transformar sonrisas con la máxima naturalidad y armonía facial.",
        features: ["Carillas de Cerámica", "Mock-up Digital", "Lentes de Contacto Dental", "Incrustaciones Inlay/Onlay"],
        image: "✨"
    }
};

function initServiceDetails() {
    const serviceCards = document.querySelectorAll('.service-card');
    const detailContent = document.getElementById('detail-content');

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const type = card.getAttribute('data-detail');
            const data = serviceData[type];
            
            if (data) {
                renderDetails(data);
                navigateTo('specialties');
            }
        });
    });

    function renderDetails(data) {
        detailContent.innerHTML = `
            <div class="detail-view animate-in">
                <div class="detail-header">
                    <span class="detail-icon">${data.image}</span>
                    <h2>${data.title}</h2>
                </div>
                <p class="detail-desc">${data.description}</p>
                <div class="detail-specs">
                    <h3>Especificaciones Técnicas:</h3>
                    <ul class="specs-list">
                        ${data.features.map(f => `<li><span class="check">✓</span> ${f}</li>`).join('')}
                    </ul>
                </div>
                <div class="detail-cta">
                    <button class="btn btn-primary" onclick="navigateTo('contact')">Consultar Caso Clínico</button>
                </div>
            </div>
        `;
    }
}

// Global Animation helper for dynamically added elements
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            animation: fadeInSlide 0.6s ease-out forwards;
        }
        .detail-view {
            max-width: 800px;
            margin: 2rem auto;
            background: white;
            padding: 3rem;
            border-radius: 24px;
            box-shadow: var(--shadow-soft);
            border: 1px solid var(--glass-border);
        }
        .detail-header {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        .detail-icon { font-size: 3.5rem; }
        .detail-desc { font-size: 1.2rem; color: var(--text-muted); margin-bottom: 2rem; }
        .specs-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
        .specs-list li { display: flex; align-items: center; gap: 0.75rem; font-weight: 500; }
        .check { color: var(--accent); font-weight: bold; }
        .btn-back { background: none; border: none; color: var(--text-muted); cursor: pointer; font-weight: 600; margin-bottom: 2rem; transition: var(--transition-smooth); }
        .btn-back:hover { color: var(--accent); transform: translateX(-5px); }
        .detail-cta { margin-top: 3rem; border-top: 1px solid var(--glass-border); padding-top: 2rem; text-align: center; }
    </style>
`);
