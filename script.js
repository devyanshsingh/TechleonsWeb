document.addEventListener('DOMContentLoaded', () => {
    
    // Check if we are on the Home Page
    const enterBtn = document.getElementById('enter-btn');
    
    if(enterBtn) {
        const thunder = document.getElementById('thunder-sound');
        const overlay = document.getElementById('flash-overlay');

        enterBtn.addEventListener('click', () => {
            // 1. Thunder
            thunder.play();
            
            // 2. Visual Flash
            overlay.style.backgroundColor = "white";
            overlay.style.opacity = "1";
            
            // 3. Navigate after 1 second
            setTimeout(() => {
                // Flash fades
                overlay.style.transition = "opacity 1s";
                overlay.style.opacity = "0";
                
                // Redirect to Events Page
                window.location.href = "events.html"; 
            }, 800);
        });
    }
});