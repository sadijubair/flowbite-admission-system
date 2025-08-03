// Flowbite enhancement script for better UX
document.addEventListener('DOMContentLoaded', function() {
    
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 100}ms`;
        section.classList.add('fade-in');
    });

    // Enhanced form validation
    const inputs = document.querySelectorAll('.field input, .field select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('focus', function() {
            this.classList.remove('invalid', 'valid');
        });
    });

    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Auto-save form data to localStorage (optional)
    if (typeof Storage !== "undefined") {
        const form = document.getElementById('main-form');
        if (form) {
            const formInputs = form.querySelectorAll('input, select, textarea');
            
            // Load saved data
            formInputs.forEach(input => {
                const savedValue = localStorage.getItem(`form_${input.name}`);
                if (savedValue && input.value === '') {
                    input.value = savedValue;
                }
            });
            
            // Save data on change
            formInputs.forEach(input => {
                input.addEventListener('change', function() {
                    localStorage.setItem(`form_${this.name}`, this.value);
                });
            });
        }
    }

    // Button loading states
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit') {
                this.classList.add('loading');
                // Remove loading state after form submission or timeout
                setTimeout(() => {
                    this.classList.remove('loading');
                }, 3000);
            }
        });
    });

    // Mobile menu enhancement
    const hamburgerIcon = document.querySelector('.hamburger-icon-container');
    const navContainer = document.querySelector('.nav-container');
    
    if (hamburgerIcon && navContainer) {
        hamburgerIcon.addEventListener('click', function() {
            navContainer.classList.toggle('show');
            this.classList.toggle('active');
        });
    }

    // Form field character counter (for text inputs with maxlength)
    const textInputs = document.querySelectorAll('input[type="text"][maxlength]');
    textInputs.forEach(input => {
        const maxLength = input.getAttribute('maxlength');
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.fontSize = '0.75rem';
        counter.style.color = '#6b7280';
        counter.style.textAlign = 'right';
        counter.style.marginTop = '0.25rem';
        
        input.parentNode.appendChild(counter);
        
        function updateCounter() {
            const remaining = maxLength - input.value.length;
            counter.textContent = `${input.value.length}/${maxLength}`;
            counter.style.color = remaining < 10 ? '#ef4444' : '#6b7280';
        }
        
        updateCounter();
        input.addEventListener('input', updateCounter);
    });
});

// Field validation function
function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.previousElementSibling && 
                      field.previousElementSibling.classList.contains('required');
    
    if (isRequired && value === '') {
        field.classList.add('invalid');
        field.classList.remove('valid');
        return false;
    } else if (value !== '') {
        // Additional validation based on field type
        let isValid = true;
        
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(value);
        } else if (field.name === 'mobileNo' || field.name === 'confirmMobileNo') {
            const phoneRegex = /^[0-9]{11}$/;
            isValid = phoneRegex.test(value);
        } else if (field.name === 'birthRegistrationNo') {
            const birthRegex = /^[0-9]{17}$/;
            isValid = birthRegex.test(value);
        }
        
        if (isValid) {
            field.classList.add('valid');
            field.classList.remove('invalid');
        } else {
            field.classList.add('invalid');
            field.classList.remove('valid');
        }
        
        return isValid;
    } else {
        field.classList.remove('invalid', 'valid');
        return true;
    }
}

// Utility function to show notifications (can be used by other scripts)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            color: white;
            font-weight: 500;
            z-index: 1000;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            animation: slideInRight 0.3s ease;
            background-color: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
        ">
            ${message}
            <button onclick="this.parentElement.parentElement.remove()" style="
                margin-left: 1rem;
                background: none;
                border: none;
                color: white;
                font-size: 1.25rem;
                cursor: pointer;
            ">&times;</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add necessary CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .hamburger-icon-container.active {
        transform: rotate(90deg);
    }
    
    .nav-container.show {
        display: block !important;
    }
`;
document.head.appendChild(style);
