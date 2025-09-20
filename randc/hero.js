// Hero Slides Data
const heroSlides = [
    {
        // Slide 1
        title: "Building Dreams, Creating Value",
        subtitle: "Premium Real Estate Development in Lagos",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920",
        primaryButtonText: "Explore Properties",
        secondaryButtonText: "Learn More"
    },
    {
        // Slide 2
        title: "Empowering Communities",
        subtitle: "Financial Solutions for Growth",
        image: "./images/Image_fx (1).jpg",
        primaryButtonText: "Get Started",
        secondaryButtonText: "Our Services"
    },
    {
        // Slide 3
        title: "Sustainable Agriculture",
        subtitle: "Driving Nigeria's Agricultural Excellence",
        image: "./images/image2.jpg",
        primaryButtonText: "Our Impact",
        secondaryButtonText: "Contact Us"
    }
];

// Styling Options
const styling = {
    sectionHeight: "h-[80vh]",
    overlayGradient: "from-blue-900/80 to-orange-500/40",
    textColor: "text-white",
    titleSize: "text-5xl md:text-6xl",
    subtitleSize: "text-xl md:text-2xl",
    primaryButtonBg: "bg-orange-500",
    primaryButtonHoverBg: "hover:bg-orange-600",
    primaryButtonText: "text-white",
    secondaryButtonBorder: "border-white",
    secondaryButtonText: "text-white",
    secondaryButtonHoverBg: "hover:bg-white",
    secondaryButtonHoverText: "hover:text-blue-900",
    showNavigationArrows: true,
    showDots: true,
    showSecondaryButton: true
};

// Auto-play settings
const autoPlayEnabled = true;
const autoPlayInterval = 5000; // milliseconds

let currentSlide = 0;
let autoPlayTimer = null;

// Custom SVG Arrow Components
const chevronLeftSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" class="w-6 h-6 text-white">
        <path d="M15 18l-6-6 6-6" />
    </svg>
`;

const chevronRightSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" class="w-6 h-6 text-white">
        <path d="M9 18l6-6-6-6" />
    </svg>
`;

// Initialize the hero section
function initHero() {
    preloadImages(); // Preload images for smoother transitions
    createBackgroundImages();
    createContent();
    if (styling.showNavigationArrows) createNavigationArrows();
    if (styling.showDots) createDotsIndicator();
    startAutoPlay();
}

// Create background images
function createBackgroundImages() {
    const backgroundContainer = document.getElementById('hero-background');
    
    heroSlides.forEach((slide, index) => {
        const img = document.createElement('img');
        img.src = slide.image;
        img.alt = slide.title;
        img.className = `hero-bg-image absolute object-top inset-0 w-full h-full object-cover ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
        }`;
        backgroundContainer.appendChild(img);
    });

    // Add gradient overlay
    const overlay = document.createElement('div');
    overlay.className = `absolute inset-0 bg-gradient-to-r ${styling.overlayGradient} z-20`;
    backgroundContainer.appendChild(overlay);
}

// Preload images for smoother transitions
function preloadImages() {
    heroSlides.forEach((slide) => {
        const img = new Image();
        img.src = slide.image;
    });
}

// Create content
function createContent() {
    const contentContainer = document.getElementById('hero-content');
    const slide = heroSlides[currentSlide];

    contentContainer.classList.add('hero-content-container', 'opacity-0'); // Start hidden
    contentContainer.innerHTML = `
        <h1 class="${styling.titleSize} ${styling.textColor} font-bold mb-4 animate-fade-in">
            ${slide.title}
        </h1>
        <p class="${styling.subtitleSize} ${styling.textColor} mb-8 animate-fade-in-delay">
            ${slide.subtitle}
        </p>
        <div class="flex flex-wrap gap-4">
            <button onclick="handlePrimaryButtonClick()" class="${styling.primaryButtonBg} ${styling.primaryButtonText} cursor-pointer px-8 py-3 rounded-full ${styling.primaryButtonHoverBg} transition transform hover:scale-105">
                ${slide.primaryButtonText}
            </button>
            ${styling.showSecondaryButton ? `
                <button onclick="handleSecondaryButtonClick()" class="border-2 ${styling.secondaryButtonBorder} ${styling.secondaryButtonText} cursor-pointer px-8 py-3 rounded-full ${styling.secondaryButtonHoverBg} ${styling.secondaryButtonHoverText} transition">
                    ${slide.secondaryButtonText}
                </button>
            ` : ''}
        </div>
    `;
    
    // Trigger fade-in animation after content is set
    setTimeout(() => {
        contentContainer.classList.remove('opacity-0');
        contentContainer.classList.add('animate-fade-in');
    }, 50); // Small delay to ensure the content is rendered before animation
}

// Create navigation arrows
function createNavigationArrows() {
    const arrowsContainer = document.getElementById('navigation-arrows');
    
    arrowsContainer.innerHTML = `
        <button onclick="prevSlide()" class="absolute cursor-pointer left-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/30 transition" aria-label="Previous slide">
            ${chevronLeftSVG}
        </button>
        <button onclick="nextSlide()" class="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hover:bg-white/30 transition" aria-label="Next slide">
            ${chevronRightSVG}
        </button>
    `;
}

// Create dots indicator
function createDotsIndicator() {
    const dotsContainer = document.getElementById('dots-indicator');
    
    dotsContainer.innerHTML = `
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            ${heroSlides.map((_, index) => `
                <button onclick="goToSlide(${index})" class="h-3 rounded-full transition-all ${
                    index === currentSlide ? 'bg-orange-500 w-8' : 'bg-white/50 w-3 hover:bg-white/70'
                }" aria-label="Go to slide ${index + 1}"></button>
            `).join('')}
        </div>
    `;
}

// Navigation functions
function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
    updateSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlide();
}

// Update slide display
function updateSlide() {
    // Update background images with smooth transitions
    const images = document.querySelectorAll('#hero-background img');
    images.forEach((img, index) => {
        img.className = `hero-bg-image absolute object-top inset-0 w-full h-full object-cover ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
        }`;
    });

    // Update content with smooth fade animation
    createContent();

    // Update dots
    if (styling.showDots) {
        createDotsIndicator();
    }

    // Reset auto-play timer
    resetAutoPlay();
}

// Auto-play functionality
function startAutoPlay() {
    if (autoPlayEnabled) {
        autoPlayTimer = setInterval(nextSlide, autoPlayInterval);
    }
}

function resetAutoPlay() {
    if (autoPlayEnabled) {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }
}

// Button click handlers
function handlePrimaryButtonClick() {
    console.log(`Primary button clicked - Slide ${currentSlide + 1}`);
    // Add your primary button action here
}

function handleSecondaryButtonClick() {
    console.log(`Secondary button clicked - Slide ${currentSlide + 1}`);
    // Add your secondary button action here
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initHero);
