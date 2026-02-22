
// the animation of increasing numbers in nearly page 2 
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.CounterValue');   
    const duration = 2000; 
    const increment = 10;  

     function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const incrementValue = target / (duration / increment);
        let current = 0;
        
       
        const updateCounter = () => {
            current += incrementValue;
            
            if (current < target) {
                counter.innerText = Math.ceil(current);
                setTimeout(updateCounter, increment);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCounter();
    }
    
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    function startAnimations() {
        counters.forEach(counter => {
            if (isInViewport(counter) && counter.getAttribute('data-animated') !== 'true') {
                counter.setAttribute('data-animated', 'true');
                animateCounter(counter);
            }
        });
    }
    
    startAnimations();
    
    window.addEventListener('scroll', startAnimations);
    
    window.addEventListener('load', startAnimations);
});

