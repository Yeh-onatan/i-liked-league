let scrollText = document.getElementById('scroll');
const scrollUpdater = document.getElementById('scroll');
const mapElement = document.querySelector('.main-container');

window.addEventListener('scroll', () => {
    let scrollValue = 0;
    
    scrollText.style.transform = `translateY(${scrollValue}px)`;
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            scrollUpdater.textContent = "CLICK ON THE CAMPS AND LANES";
        } else {
            scrollUpdater.textContent = "SCROLL DOWN";
    }
});
    }, {
        threshold: 0.1 
    });

observer.observe(mapElement);


document.addEventListener('DOMContentLoaded', function() {
    const champions = document.querySelectorAll('.KATA, .EKKO, .LUCI, .RIVENRIGHT, .RIVEN, .TALON, .ZAC, .ZOE, .RYZE, .RENEK, .KHA, .namesec');
    const champBG = document.querySelector('.champBG');
    const content1 = document.querySelector('.content1');
    const mainMap = document.querySelector('.mainMap');
    const mapContainer = document.querySelector('.new-background');

    function handleScroll() {
        const contentRect = content1.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const fadeInThreshold = -windowHeight * 0.1; 
        const fadeOutThreshold = -contentRect.height * 0.6; 

        const shouldFadeIn = contentRect.top < fadeInThreshold;
        const shouldFadeOut = contentRect.top < fadeOutThreshold;

        if (shouldFadeOut) {
            champBG.classList.remove('fade-in');
            champBG.classList.add('fade-out');
        } else if (shouldFadeIn) {
            champBG.classList.add('fade-in');
            champBG.classList.remove('fade-out');
        } else {
            champBG.classList.remove('fade-in');
            champBG.classList.remove('fade-out');
        }

        champions.forEach(champion => {
            if (shouldFadeOut) {
                champion.classList.remove('fade-in');
                champion.classList.add('fade-out');
            } else if (shouldFadeIn) {
                champion.classList.add('fade-in');
                champion.classList.remove('fade-out');
            } else {
                champion.classList.remove('fade-in');
                champion.classList.remove('fade-out');
            }
        });
    }

    const movementStrength = 15;
    
    mapContainer.addEventListener('mousemove', function(e) {
        const rect = mapContainer.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const distanceX = (e.clientX - rect.left - centerX) / centerX;
        const distanceY = (e.clientY - rect.top - centerY) / centerY;
        
        mainMap.style.transform = `translate(${distanceX * movementStrength}px, ${distanceY * movementStrength}px)`;
    });
    
    mapContainer.addEventListener('mouseleave', function() {
        mainMap.style.transform = 'translate(0, 0)';
    });

    window.addEventListener('scroll', handleScroll);

    handleScroll();

    document.addEventListener('DOMContentLoaded', function() {
        const mapContainer = document.querySelector('.new-background');
        const mainMap = document.querySelector('.mainMap');
        const movementStrength = 15;
        
        mapContainer.addEventListener('mousemove', function(e) {
            const rect = mapContainer.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const distanceX = (e.clientX - rect.left - centerX) / centerX;
            const distanceY = (e.clientY - rect.top - centerY) / centerY;
            
            mainMap.style.transform = `translate(${distanceX * movementStrength}px, ${distanceY * movementStrength}px)`;
        });
        
        mapContainer.addEventListener('mouseleave', function() {
            mainMap.style.transform = 'translate(0, 0)';
        });
    });
    
});