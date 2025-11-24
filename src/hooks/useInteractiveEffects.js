import { useEffect } from 'react';

const useInteractiveEffects = () => {
    useEffect(() => {
        // Dynamic button glow effect on mouse move
        const handleMouseMove = (e) => {
            const glowButtons = document.querySelectorAll('.animate-glow');
            glowButtons.forEach(button => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                    button.style.boxShadow = `${x - rect.width / 2}px ${y - rect.height / 2}px 30px rgba(59, 130, 246, 0.5)`;
                } else {
                    button.style.boxShadow = ''; // Reset if not hovering
                }
            });
        };

        // Parallax effect for hero section
        const handleScroll = () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('#hero .absolute.inset-0');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        };

        // Keyboard navigation
        const handleKeyDown = (e) => {
            // Press 'D' for download, 'B' for buy
            if (e.key === 'd' || e.key === 'D') {
                const downloadBtn = Array.from(document.querySelectorAll('button'))
                    .find(btn => btn.textContent.includes('Download'));
                if (downloadBtn) downloadBtn.click();
            }

            if (e.key === 'b' || e.key === 'B') {
                const buyBtn = Array.from(document.querySelectorAll('button'))
                    .find(btn => btn.textContent.includes('Buy'));
                if (buyBtn) buyBtn.click();
            }
        };

        document.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('scroll', handleScroll);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);
};

export default useInteractiveEffects;
