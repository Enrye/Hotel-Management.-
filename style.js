// NAVBAR SECTION
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// SCROLL SECTIONS
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

// SECTION 1 - MAIN SLIDER
const slider = document.querySelector('.slider');
const sliderSlides = document.querySelectorAll('.slide');
const sliderPrev = document.querySelector('.prev');
const sliderNext = document.querySelector('.next');
const sliderToggle = document.querySelector('.toggle-auto');

if (slider && sliderSlides.length) {
    let currentSlide = 0;
    let isAutoPlaying = true;
    let slideInterval = setInterval(nextSlide, 13000);

    function updateSliderPosition() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % sliderSlides.length;
        updateSliderPosition();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + sliderSlides.length) % sliderSlides.length;
        updateSliderPosition();
    }

    function toggleAutoPlay() {
        isAutoPlaying = !isAutoPlaying;
        sliderToggle.textContent = isAutoPlaying ? 'Pause Slideshow' : 'Play Slideshow';
        sliderToggle.classList.toggle('paused');
        
        if (isAutoPlaying) {
            slideInterval = setInterval(nextSlide, 3000);
        } else {
            clearInterval(slideInterval);
        }
    }

    // Slider Event Listeners
    sliderPrev?.addEventListener('click', () => {
        prevSlide();
        if (isAutoPlaying) {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 3000);
        }
    });

    sliderNext?.addEventListener('click', () => {
        nextSlide();
        if (isAutoPlaying) {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 3000);
        }
    });

    sliderToggle?.addEventListener('click', toggleAutoPlay);

    slider.addEventListener('mouseenter', () => {
        if (isAutoPlaying) clearInterval(slideInterval);
    });

    slider.addEventListener('mouseleave', () => {
        if (isAutoPlaying) slideInterval = setInterval(nextSlide, 3000);
    });
}

// SECTION 6 - CAROUSEL
const carouselTrack = document.querySelector('.carousel-track');
const carouselSlides = document.querySelectorAll('.carousel-slide');
const pauseButton = document.querySelector('.pause-button');
const speedButton = document.querySelector('.speed-button');

if (carouselTrack && carouselSlides.length) {
    let isPaused = false;
    let currentPosition = 0;
    let speed = 1;
    let animationId;

    // Initialize carousel
    if (!carouselTrack.dataset.initialized) {
        carouselTrack.innerHTML += carouselTrack.innerHTML;
        carouselTrack.dataset.initialized = 'true';
    }

    function animateCarousel() {
        if (!isPaused) {
            currentPosition -= speed;
            const slideWidth = 320;
            const totalWidth = slideWidth * (carouselSlides.length / 2);

            if (Math.abs(currentPosition) >= totalWidth) {
                currentPosition = 0;
            }

            carouselTrack.style.transform = `translateX(${currentPosition}px)`;
        }
        animationId = requestAnimationFrame(animateCarousel);
    }

    // Start carousel animation
    animateCarousel();

    // Carousel controls
    const speeds = [
        { name: 'Slow', value: 0.5 },
        // { name: 'Normal', value: 1 },
        // { name: 'Fast', value: 2 }
    ];
    let currentSpeedIndex = 1;

    // Carousel Event Listeners
    pauseButton?.addEventListener('click', () => {
        isPaused = !isPaused;
        pauseButton.textContent = isPaused ? 'Resume' : 'Pause';
    });

    speedButton?.addEventListener('click', () => {
        currentSpeedIndex = (currentSpeedIndex + 1) % speeds.length;
        speed = speeds[currentSpeedIndex].value;
        speedButton.textContent = `Speed: ${speeds[currentSpeedIndex].name}`;
    });

    carouselTrack.addEventListener('mouseenter', () => {
        if (!isPaused) {
            isPaused = true;
            pauseButton.textContent = 'Resume';
        }
    });

    carouselTrack.addEventListener('mouseleave', () => {
        if (pauseButton.textContent === 'Resume') {
            isPaused = false;
            pauseButton.textContent = 'Pause';
        }
    });

    // Cleanup
    window.addEventListener('unload', () => {
        cancelAnimationFrame(animationId);
    });
}