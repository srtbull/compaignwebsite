// Prime Video Clone JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    
    // Theme toggle click handler
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add a subtle animation effect
        body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Content card hover effects
    const contentCards = document.querySelectorAll('.content-card');
    contentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Category card interactions
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // CTA button interaction
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Simulate loading
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                alert('Thank you for your interest! Please contact us at rob4gpcouncil@gmail.com to get involved with our campaign.');
                        }, 2000);
        });
    }

    // Social Media Sharing Functions
    window.shareToFacebook = function() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Check out Rob Wasylciw for Grande Prairie City Council! A local leader focused on better internet, lower taxes, and stronger community. #RobForCouncil #GrandePrairie');
        const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`;
        window.open(shareUrl, '_blank', 'width=600,height=400');
    };

    window.shareToTwitter = function() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Check out Rob Wasylciw for Grande Prairie City Council! A local leader focused on better internet, lower taxes, and stronger community. #RobForCouncil #GrandePrairie');
        const shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        window.open(shareUrl, '_blank', 'width=600,height=400');
    };

    window.shareToInstagram = function() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Check out Rob Wasylciw for Grande Prairie City Council! A local leader focused on better internet, lower taxes, and stronger community. #RobForCouncil #GrandePrairie');
        
        // Instagram doesn't have a direct share URL, so we'll copy the text and URL to clipboard
        const shareText = `Check out Rob Wasylciw for Grande Prairie City Council! A local leader focused on better internet, lower taxes, and stronger community.\n\n${url}\n\n#RobForCouncil #GrandePrairie`;
        
        navigator.clipboard.writeText(shareText).then(function() {
            // Show success message
            const instagramBtn = document.querySelector('.instagram-share');
            const originalText = instagramBtn.innerHTML;
            instagramBtn.innerHTML = '<i class="fas fa-check"></i> Copied to Instagram!';
            instagramBtn.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                instagramBtn.innerHTML = originalText;
                instagramBtn.style.backgroundColor = '';
            }, 2000);
            
            // Open Instagram in new tab
            window.open('https://www.instagram.com/', '_blank');
        }).catch(function(err) {
            console.error('Could not copy text: ', err);
            alert('Could not copy text. Please copy manually: ' + shareText);
        });
    };

    window.copyCampaignLink = function() {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(function() {
            // Show success message
            const copyBtn = document.querySelector('.copy-link');
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Link Copied!';
            copyBtn.style.backgroundColor = '#28a745';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.backgroundColor = '';
            }, 2000);
        }).catch(function(err) {
            console.error('Could not copy text: ', err);
            alert('Could not copy link. Please copy manually: ' + url);
        });
    };

    // Search functionality (basic)
    const searchIcon = document.querySelector('.search');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const searchTerm = prompt('Search our platform and policies:');
            if (searchTerm) {
                alert(`Searching for: "${searchTerm}"\nThis would search our platform, policies, and campaign materials.`);
            }
        });
    }

    // User menu interaction
    const userMenu = document.querySelector('.user-menu');
    if (userMenu) {
        userMenu.addEventListener('click', function() {
            alert('Campaign menu clicked!\nContact us to learn more about volunteering or donating to our campaign.');
        });
    }



    // Lazy loading for images (simulation)
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWEyNDJkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2I5YjliOSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlPC90ZXh0Pjwvc3ZnPg==';
        });
    });

    // Add loading animation to page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open modals or menus
            console.log('Escape pressed - closing menus');
        }
    });

    // Add some dynamic content loading simulation
    function simulateContentLoading() {
        const contentGrid = document.querySelector('.content-grid');
        if (contentGrid) {
            // Simulate loading more content
            setTimeout(() => {
                const loadingIndicator = document.createElement('div');
                loadingIndicator.textContent = 'Loading more content...';
                loadingIndicator.style.textAlign = 'center';
                loadingIndicator.style.padding = '20px';
                loadingIndicator.style.color = '#b3b3b3';
                
                contentGrid.appendChild(loadingIndicator);
                
                setTimeout(() => {
                    loadingIndicator.remove();
                }, 2000);
            }, 5000);
        }
    }

    // Start content loading simulation
    simulateContentLoading();

    // Election Day countdown timer
    function updateElectionCountdown() {
        const electionDate = new Date('October 20, 2025 20:00:00').getTime();
        const now = new Date().getTime();
        const distance = electionDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        // Add countdown to the featured card if it exists
        const featuredCard = document.querySelector('.featured-card');
        if (featuredCard && days >= 0) {
            let countdownElement = featuredCard.querySelector('.election-countdown');
            if (!countdownElement) {
                countdownElement = document.createElement('div');
                countdownElement.className = 'election-countdown';
                countdownElement.style.cssText = `
                    background: linear-gradient(45deg, #ff6b6b, #ee5a24);
                    color: white;
                    padding: 10px 15px;
                    border-radius: 5px;
                    font-weight: 700;
                    text-align: center;
                    margin-top: 10px;
                    font-size: 0.9rem;
                `;
                featuredCard.querySelector('.card-content').appendChild(countdownElement);
            }
            
            if (days === 0) {
                countdownElement.innerHTML = `🗳️ <strong>ELECTION DAY IS TODAY!</strong> 🗳️<br>Polls close in ${hours}h ${minutes}m`;
            } else {
                countdownElement.innerHTML = `🗳️ <strong>${days} DAYS UNTIL ELECTION DAY</strong> 🗳️<br>${hours}h ${minutes}m remaining`;
            }
        }
    }

    // Update countdown every minute
    updateElectionCountdown();
    setInterval(updateElectionCountdown, 60000);

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.content-card, .category-card, .section-title');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    console.log('Rob For City Council website loaded successfully!');
}); 