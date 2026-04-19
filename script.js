const navLinks = Array.from(document.querySelectorAll('.sidebar-nav a'));
const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const promoPopup = document.getElementById('promo-popup');
const promoClose = document.getElementById('promo-close');
const promoTitle = document.getElementById('promo-title');
const promoCopy = document.getElementById('promo-copy');
const promoLabel = document.getElementById('promo-label');
const promoPrimary = document.getElementById('promo-primary');
const promoSecondary = document.getElementById('promo-secondary');
const promoBarFill = document.getElementById('promo-bar-fill');
const promoLinks = Array.from(document.querySelectorAll('.promo-grid a'));
let activeGalleryIndex = 0;
let activePromoIndex = 0;
let promoTimer = 0;

const promoItems = [
    {
        title: 'LA ATTORNEYS NETWORK',
        copy: 'Referral access to attorneys working across civil rights, defense strategy, and procedural consulting.',
        label: 'Legal Services',
        primaryText: 'View Network',
        primaryHref: 'https://www.smartlaw.org/',
        secondaryText: 'Open Partner Site',
        secondaryHref: 'https://www.lacba.org/'
    },
    {
        title: 'FIREARMS TRAINING ACADEMY',
        copy: 'Scenario-based range instruction, safety coursework, and firearms fundamentals with licensed trainers.',
        label: 'Tactical Training',
        primaryText: 'Book Training',
        primaryHref: 'https://socafirearmsacademy.com/',
        secondaryText: 'Open Partner Site',
        secondaryHref: 'https://socafirearmsacademy.com/about-us/'
    },
    {
        title: 'PHYSICAL FITNESS PROGRAM',
        copy: 'Strength, conditioning, and law-enforcement-focused performance coaching built for readiness and recovery.',
        label: 'Performance Coaching',
        primaryText: 'Start Program',
        primaryHref: 'https://www.effective.fitness/',
        secondaryText: 'Open Partner Site',
        secondaryHref: 'https://www.effective.fitness/'
    },
    {
        title: 'LEGAL TRAINING COURSES',
        copy: 'Executive education and legal coursework covering procedure, policy review, and courtroom preparation.',
        label: 'Professional Education',
        primaryText: 'Explore Courses',
        primaryHref: 'https://law.ucla.edu/executive-education',
        secondaryText: 'Open Partner Site',
        secondaryHref: 'https://law.ucla.edu/'
    }
];

const sections = ['home', 'cases', 'map-section', 'about', 'donate']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

function setActiveNav(id) {
    navLinks.forEach((link) => {
        const linkId = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', linkId === id);
    });
}

if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

            if (visible) {
                setActiveNav(visible.target.id);
            }
        },
        {
            rootMargin: '-15% 0px -60% 0px',
            threshold: [0.2, 0.45, 0.7]
        }
    );

    sections.forEach((section) => observer.observe(section));
}

setActiveNav('home');

function renderLightbox(index) {
    const card = galleryCards[index];
    const image = card?.querySelector('img');
    const src = card?.getAttribute('data-full') || image?.src || '';
    const title = card?.getAttribute('data-title') || card?.querySelector('h3')?.textContent || '';
    const alt = image?.alt || title;

    if (!src || !lightboxImage || !lightboxTitle) {
        return;
    }

    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightboxTitle.textContent = title;
    activeGalleryIndex = index;
}

function openLightbox(index) {
    if (!lightbox || !lightboxImage || !lightboxTitle) {
        return;
    }

    renderLightbox(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    if (!lightbox || !lightboxImage) {
        return;
    }

    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
}

function openPromo() {
    startPromoRotation();
    promoPopup?.classList.add('is-open');
    promoPopup?.setAttribute('aria-hidden', 'false');
}

function closePromo() {
    stopPromoRotation();
    promoPopup?.classList.remove('is-open');
    promoPopup?.setAttribute('aria-hidden', 'true');
}

function renderPromo(index) {
    const item = promoItems[index];

    if (!item || !promoTitle || !promoCopy || !promoLabel || !promoPrimary || !promoSecondary) {
        return;
    }

    promoTitle.textContent = item.title;
    promoCopy.textContent = item.copy;
    promoLabel.textContent = item.label;
    promoPrimary.textContent = item.primaryText;
    promoPrimary.href = item.primaryHref;
    promoSecondary.textContent = item.secondaryText;
    promoSecondary.href = item.secondaryHref;
    activePromoIndex = index;

    promoLinks.forEach((link) => {
        const linkIndex = Number(link.dataset.promoIndex);
        link.classList.toggle('is-active', linkIndex === index);
    });

    restartPromoBar();
}

function restartPromoBar() {
    if (!promoBarFill) {
        return;
    }

    promoBarFill.style.animation = 'none';
    void promoBarFill.offsetWidth;
    promoBarFill.style.animation = '';
}

function nextPromo() {
    const nextIndex = (activePromoIndex + 1) % promoItems.length;
    renderPromo(nextIndex);
}

function stopPromoRotation() {
    if (promoTimer) {
        window.clearInterval(promoTimer);
        promoTimer = 0;
    }
}

function startPromoRotation() {
    stopPromoRotation();
    renderPromo(activePromoIndex);
    promoTimer = window.setInterval(nextPromo, 5500);
}

galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
        const index = galleryCards.indexOf(card);
        openLightbox(index);
    });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightboxPrev?.addEventListener('click', () => {
    const nextIndex = (activeGalleryIndex - 1 + galleryCards.length) % galleryCards.length;
    renderLightbox(nextIndex);
});
lightboxNext?.addEventListener('click', () => {
    const nextIndex = (activeGalleryIndex + 1) % galleryCards.length;
    renderLightbox(nextIndex);
});
lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

promoClose?.addEventListener('click', closePromo);
promoPopup?.addEventListener('click', (event) => {
    if (event.target === promoPopup) {
        closePromo();
    }
});

promoLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
        const index = Number(link.dataset.promoIndex);
        if (!Number.isNaN(index)) {
            renderPromo(index);
        }
    });

    link.addEventListener('focus', () => {
        const index = Number(link.dataset.promoIndex);
        if (!Number.isNaN(index)) {
            renderPromo(index);
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (lightbox?.classList.contains('is-open') && event.key === 'ArrowLeft') {
        const nextIndex = (activeGalleryIndex - 1 + galleryCards.length) % galleryCards.length;
        renderLightbox(nextIndex);
    }

    if (lightbox?.classList.contains('is-open') && event.key === 'ArrowRight') {
        const nextIndex = (activeGalleryIndex + 1) % galleryCards.length;
        renderLightbox(nextIndex);
    }

    if (event.key === 'Escape') {
        closeLightbox();
        closePromo();
    }
});

window.addEventListener('load', () => {
    renderPromo(0);
    window.setTimeout(openPromo, 700);
});

const map = L.map('map', {
    zoomControl: false,
    scrollWheelZoom: false
}).setView([34.033, -118.265], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.control.zoom({ position: 'bottomright' }).addTo(map);

[
    {
        coords: [34.018, -118.287],
        title: 'South Central complaint cluster',
        text: 'Resident reports point to recurring stop activity and force complaints near major corridors.'
    },
    {
        coords: [33.989, -118.291],
        title: '77th Street review zone',
        text: 'Use-of-force cases and body-camera review requests remain a recurring public concern.'
    },
    {
        coords: [34.007, -118.256],
        title: 'South LA community briefing',
        text: 'Organizers continue pushing for clearer patrol accountability metrics and stop data.'
    },
    {
        coords: [34.0522, -118.2437],
        title: 'Downtown Los Angeles reference point',
        text: 'Citywide reporting context connects South LA patterns to wider Los Angeles oversight debates.'
    }
].forEach((point) => {
    L.circleMarker(point.coords, {
        radius: 8,
        weight: 2,
        color: '#d85a07',
        fillColor: '#d5ff55',
        fillOpacity: 0.85
    })
        .addTo(map)
        .bindPopup(`<strong>${point.title}</strong><br>${point.text}`);
});
