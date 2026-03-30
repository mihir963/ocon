// Scroll Reveal Animation Script
document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        // Element becomes visible when it's 100px inside viewport
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            }
        });
    };

    // Trigger immediately on load to show elements already in view
    revealOnScroll();

    // Trigger on scroll event
    window.addEventListener("scroll", revealOnScroll);

    // Product filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogCards = document.querySelectorAll('.catalog-card');

    const filterProducts = (category) => {
        catalogCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');
            filterProducts(button.getAttribute('data-filter'));
        });
    });

    // Enquiry modal
    const modal = document.getElementById('enquiryModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModalBtn = document.getElementById('closeModal');
    const productInput = document.getElementById('enquiryProduct');
    const enquiryForm = document.getElementById('enquiryForm');

    if (!modal || !modalOverlay || !closeModalBtn || !productInput || !enquiryForm) {
        console.error('Modal elements not found:', { modal, modalOverlay, closeModalBtn, productInput, enquiryForm });
        return;
    }

    const openModal = (productName) => {
        productInput.value = productName;
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modal.classList.remove('show');
        modal.setAttribute('aria-hidden', 'true');
        enquiryForm.reset();
        productInput.value = '';
    };

    document.querySelectorAll('.btn-enquire').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal(btn.getAttribute('data-product'));
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

    enquiryForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Get form data
        const formData = {
            fullName: enquiryForm.fullName.value,
            phone: enquiryForm.phone.value,
            productId: enquiryForm.productId.value || null,
            message: enquiryForm.message.value || null
        };

        try {
            // Submit to API
            const response = await fetch('http://localhost:5000/api/enquiry', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            console.log('API Response:', result);

            if (result.success) {
                alert('Thanks for your enquiry. We will contact you soon.');
                closeModal();
            } else {
                // Show detailed error message
                let errorMsg = result.message || 'Failed to submit enquiry';
                if (result.errors && Array.isArray(result.errors)) {
                    errorMsg = result.errors.map(e => e.msg).join('\n');
                }
                alert('Error: ' + errorMsg);
                console.error('Validation errors:', result.errors);
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Error: Could not connect to server. Make sure the backend is running on http://localhost:5000');
        }
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });
    }
});
