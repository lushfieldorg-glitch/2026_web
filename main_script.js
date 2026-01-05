// ============================================================================
// HEADER SCROLL BEHAVIOR
// ============================================================================

const header = document.getElementById('header');
const eventCards = document.querySelectorAll('.event-card');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    header.classList.add('is-small');
  } else {
    header.classList.remove('is-small');
  }
});

// ============================================================================
// EVENT CARD SELECTION
// ============================================================================

eventCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    // Remove active class from all cards
    eventCards.forEach(c => c.classList.remove('event-card--active'));
    // Add active class to clicked card
    card.classList.add('event-card--active');
  });

  // Set first card as active by default
  if (index === 0) {
    card.classList.add('event-card--active');
  }
});

// ============================================================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================================================
// BUTTON HOVER EFFECTS
// ============================================================================

const primaryButton = document.querySelector('.btn--primary');

if (primaryButton) {
  primaryButton.addEventListener('mouseenter', () => {
    primaryButton.style.transform = 'scale(1.02)';
  });

  primaryButton.addEventListener('mouseleave', () => {
    primaryButton.style.transform = 'scale(1)';
  });

  primaryButton.addEventListener('click', () => {
    alert('Thank you for your interest! We will get back to you soon.');
  });
}

// ============================================================================
// DYNAMIC HEADER HEIGHT ADJUSTMENT FOR MAIN CONTENT
// ============================================================================

const mainContent = document.querySelector('.main-content');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300 && mainContent) {
    if (mainContent.style.marginTop !== '70px') {
      mainContent.style.marginTop = '70px';
    }
  } else if (mainContent) {
    if (mainContent.style.marginTop !== '100vh') {
      mainContent.style.marginTop = '100vh';
    }
  }
});

// ============================================================================
// PAGE LOAD INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('LUSH FIELD Website loaded successfully');
  
  // Ensure first event card is marked as active
  if (eventCards.length > 0) {
    eventCards[0].classList.add('event-card--active');
  }
});

// ============================================================================
// RESPONSIVE HEADER ADJUSTMENT
// ============================================================================

window.addEventListener('resize', () => {
  // Adjust header on resize if needed
  const viewport = window.innerWidth;
  
  if (viewport < 768) {
    // Mobile adjustments
    header.style.backgroundAttachment = 'scroll';
  } else {
    // Desktop
    header.style.backgroundAttachment = 'fixed';
  }
});

// ============================================================================
// LAZY LOADING PREPARATION (For future image optimization)
// ============================================================================

if ('IntersectionObserver' in window) {
  const imageElements = document.querySelectorAll('.event-card__image');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        // Images are loaded via CSS gradients, but this can be enhanced
        observer.unobserve(img);
      }
    });
  });

  imageElements.forEach(img => imageObserver.observe(img));
}