// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Premium Search Overlay Logic
const searchBtn = document.querySelector("#search-button");
const searchOverlay = document.querySelector("#search-overlay");
const closeSearchBtn = document.querySelector("#close-search-btn");
const searchInput = document.querySelector("#search-input");
const searchFeedback = document.querySelector("#search-feedback");

// Search targets
const productCards = document.querySelectorAll(".product-card");
const searchMenuCards = document.querySelectorAll(".menu-card");
const allSearchableCards = [...productCards, ...searchMenuCards];

searchBtn.onclick = (e) => {
  e.preventDefault();
  searchOverlay.classList.add("active");
  // Small delay to allow CSS transitions before focusing
  setTimeout(() => searchInput.focus(), 100); 
};

closeSearchBtn.onclick = (e) => {
  e.preventDefault();
  searchOverlay.classList.remove("active");
  // Reset search when closed
  searchInput.value = '';
  searchFeedback.innerText = '';
  allSearchableCards.forEach(card => card.style.display = "flex");
};

// Real-time Filtering Engine
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();
  let matchCount = 0;

  if (query === '') {
    searchFeedback.innerText = '';
    allSearchableCards.forEach(card => card.style.display = "flex");
    return;
  }

  allSearchableCards.forEach(card => {
    // Extract text from cards (titles and descriptions)
    const title = (card.querySelector("h3") || card.getAttribute('data-title') || "").toLowerCase();
    const desc = (card.getAttribute('data-desc') || card.querySelector("p")?.innerText || "").toLowerCase();
    
    if (title.includes(query) || desc.includes(query)) {
      card.style.display = "flex";
      matchCount++;
    } else {
      card.style.display = "none";
    }
  });

  // Update visual feedback
  if (matchCount > 0) {
    searchFeedback.innerText = `Found ${matchCount} result${matchCount > 1 ? 's' : ''}`;
  } else {
    searchFeedback.innerText = "No results found matching your query.";
  }
});



// Klik di luar elemen
const hm = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");


document.addEventListener("click", function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }




});

// Modal Box Data Binding & Display
const itemDetailModal = document.querySelector("#item-detail-modal");
const itemDetailButtons = document.querySelectorAll(".item-detail-button");
const modalImg = itemDetailModal.querySelector("img");
const modalTitle = itemDetailModal.querySelector("h3");
const modalDesc = itemDetailModal.querySelector("p");
const modalPrice = itemDetailModal.querySelector(".product-price span");

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    e.preventDefault();
    
    // Find closest product card to grab data attributes
    const card = btn.closest('.product-card');
    if (card) {
      modalTitle.innerText = card.getAttribute('data-title');
      modalDesc.innerText = card.getAttribute('data-desc');
      modalPrice.innerText = card.getAttribute('data-price');
      modalImg.src = card.getAttribute('data-image');
    }
    
    itemDetailModal.style.display = "flex";
  };
});

// klik tombol close modal
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
  }
};

// Cinematic Navbar Scroll Reveal
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 150) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal-section, .reveal-text, .reveal-up, .reveal-fade, .reveal-zoom');

const revealOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      return;
    } else {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});

// Custom Cursor Logic
const cursor = document.querySelector('.custom-cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const menuCards = document.querySelectorAll('.menu-card');
const galleryItems = document.querySelectorAll('.gallery-item');

if (cursor && cursorFollower) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
  });

  menuCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      cursorFollower.classList.add('hover');
    });
    card.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      cursorFollower.classList.remove('hover');
    });
  });

  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.classList.add('view-post-mode');
      cursorFollower.classList.add('hide');
    });
    item.addEventListener('mouseleave', () => {
      cursor.classList.remove('view-post-mode');
      cursorFollower.classList.remove('hide');
    });
  });

  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      cursorFollower.classList.add('hover');
    });
    link.addEventListener('mouseleave', () => {
      cursorFollower.classList.remove('hover');
    });
  });
}

// Parallax effect for gallery grid items
const galleryParallaxItems = document.querySelectorAll('.gallery-item[data-speed]');
if (galleryParallaxItems.length > 0) {
  window.addEventListener('scroll', () => {
    const gallerySection = document.querySelector('.gallery');
    if (gallerySection) {
      // Calculate how far the section is from the top of the viewport
      const sectionTop = gallerySection.getBoundingClientRect().top;
      // When section is in view, apply parallax
      if (sectionTop < window.innerHeight && sectionTop > -gallerySection.offsetHeight) {
        // Distance scrolled past the section's entry point
        const scrollOffset = (window.innerHeight - sectionTop);
        galleryParallaxItems.forEach(item => {
          let speed = parseFloat(item.getAttribute('data-speed'));
          item.style.transform = `translateY(${scrollOffset * speed}px)`;
        });
      }
    }
  });
}

// Parallax effect for floating text
const floatingText = document.querySelector('.menu-floating-text');
if (floatingText) {
  window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    // move text up slowly as we scroll down
    floatingText.style.transform = `translateY(${scrollY * -0.15}px)`;
  });
}

// Drag and Scroll Slider for Reviews
const reviewSliderWrapper = document.querySelector('.slider-wrapper');
const reviewCards = document.querySelectorAll('.review-card');

if (reviewSliderWrapper && reviewCards.length) {
  let isDown = false;
  let startX;
  let scrollLeft;

  reviewSliderWrapper.addEventListener('mousedown', (e) => {
    isDown = true;
    reviewSliderWrapper.classList.add('active');
    startX = e.pageX - reviewSliderWrapper.offsetLeft;
    scrollLeft = reviewSliderWrapper.scrollLeft;
  });

  reviewSliderWrapper.addEventListener('mouseleave', () => {
    isDown = false;
    reviewSliderWrapper.classList.remove('active');
  });

  reviewSliderWrapper.addEventListener('mouseup', () => {
    isDown = false;
    reviewSliderWrapper.classList.remove('active');
  });

  reviewSliderWrapper.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - reviewSliderWrapper.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    reviewSliderWrapper.scrollLeft = scrollLeft - walk;
  });

  // Calculate focus card based on scroll position
  const updateFocus = () => {
    const wrapperCenter = reviewSliderWrapper.getBoundingClientRect().left + reviewSliderWrapper.offsetWidth / 2;
    let closestCard = null;
    let minDistance = Infinity;

    reviewCards.forEach(card => {
      const cardRect = card.getBoundingClientRect();
      // Only act on cards in view to save perf
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(wrapperCenter - cardCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestCard = card;
      }
      card.classList.remove('focus-card');
    });

    if (closestCard) {
      closestCard.classList.add('focus-card');
    }
  };

  reviewSliderWrapper.addEventListener('scroll', updateFocus);
  
  // Call updateFocus shortly after layout calculations are done
  setTimeout(updateFocus, 150);
}

// Floating quote parallax
const floatingQuote = document.querySelector('#floating-quote');
if (floatingQuote) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    floatingQuote.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// Contact Form Interactions
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = document.querySelector('.btn-submit');
    const feedbackText = document.querySelector('.sending-feedback');
    
    // Add ripple animation class
    submitBtn.classList.add('animate-ripple');
    
    // Show sending feedback
    feedbackText.classList.add('active');
    
    // Simulate network delay and reset
    setTimeout(() => {
      submitBtn.classList.remove('animate-ripple');
      feedbackText.classList.remove('active');
      feedbackText.innerText = "Sent successfully!";
      feedbackText.classList.add('active');
      
      // Reset form
      contactForm.reset();
      
      setTimeout(() => {
        feedbackText.classList.remove('active');
        setTimeout(() => {
          feedbackText.innerText = "Sending...";
        }, 300);
      }, 2000);
      
    }, 1500);
  });
}

// Hero Background Parallax
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    let scrollY = window.scrollY;
    // Slow down the background scrolling creating an elegant parallax
    heroSection.style.backgroundPosition = `center calc(50% + ${scrollY * 0.4}px)`;
  });
}
