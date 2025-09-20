// Navigation functionality
let activeItem = "Home";
let isOpen = false;

// Navigation links
const navlinks = [
    { name: "Home" },
    { name: "Services" },
    { name: "About Us" },
    { name: "Contact" },
    { name: "Invest with Us" },
];

// Initialize the navigation
function initNavigation() {
    createNavLinks();
    setupEventListeners();
}

// Create navigation links
function createNavLinks() {
    const navContainer = document.getElementById('nav-links');
    navlinks.forEach(link => {
        const button = document.createElement('button');
        button.innerText = link.name;
        button.className = `px-4 py-2 text-base font-medium transition-all duration-300 ease-in-out whitespace-nowrap ${activeItem === link.name ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-700 cursor-pointer hover:text-orange-500'}`;
        button.onclick = () => handleItemClick(link.name);
        navContainer.appendChild(button);
    });
}

// Handle item click
function handleItemClick(itemName) {
    activeItem = itemName;
    console.log(`Active item: ${activeItem}`);
    // Add your navigation logic here
}

// Setup event listeners
function setupEventListeners() {
    const toggleButton = document.getElementById('nav-toggle');
    toggleButton.onclick = () => {
        isOpen = !isOpen;
        document.getElementById('sidebar').classList.toggle('hidden', !isOpen);
    };
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initNavigation);
