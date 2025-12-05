// Welcome Message with Name
document.addEventListener('DOMContentLoaded', function() {
    // Set initial name or get from localStorage
    let userName = localStorage.getItem('userName') || 'Guest';
    document.getElementById('userName').textContent = userName;
    
    // Change Name Button
    document.getElementById('changeNameBtn').addEventListener('click', function() {
        const newName = prompt('Please enter your name:', userName);
        if (newName && newName.trim() !== '') {
            userName = newName.trim();
            document.getElementById('userName').textContent = userName;
            localStorage.setItem('userName', userName);
            showNotification('Name updated successfully!', 'success');
        }
    });
    
    // Navigation Active State
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    // Set active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Form Validation and Submission
    const messageForm = document.getElementById('messageForm');
    const resultContent = document.getElementById('resultContent');
    
    // Input validation functions
    function validateName(name) {
        if (!name.trim()) {
            return 'Name is required';
        }
        if (name.trim().length < 2) {
            return 'Name must be at least 2 characters';
        }
        return '';
    }
    
    function validateEmail(email) {
        if (!email.trim()) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address';
        }
        return '';
    }
    
    function validatePhone(phone) {
        if (!phone.trim()) {
            return 'Phone number is required';
        }
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(phone)) {
            return 'Please enter a valid phone number';
        }
        return '';
    }
    
    function validateSubject(subject) {
        if (!subject) {
            return 'Please select a subject';
        }
        return '';
    }
    
    function validateMessage(message) {
        if (!message.trim()) {
            return 'Message is required';
        }
        if (message.trim().length < 20) {
            return 'Message must be at least 20 characters';
        }
        return '';
    }
    
    // Real-time validation
    const formInputs = ['name', 'email', 'phone', 'subject', 'messageText'];
    
    formInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        const errorElement = document.getElementById(`${inputId}Error`);
        
        input.addEventListener('blur', function() {
            validateField(inputId);
        });
        
        input.addEventListener('input', function() {
            // Clear error when user starts typing
            if (errorElement.textContent) {
                errorElement.textContent = '';
            }
        });
    });
    
    function validateField(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(`${fieldId}Error`);
        let error = '';
        
        switch(fieldId) {
            case 'name':
                error = validateName(field.value);
                break;
            case 'email':
                error = validateEmail(field.value);
                break;
            case 'phone':
                error = validatePhone(field.value);
                break;
            case 'subject':
                error = validateSubject(field.value);
                break;
            case 'messageText':
                error = validateMessage(field.value);
                break;
        }
        
        errorElement.textContent = error;
        return error === '';
    }
    
    // Form submission
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        const formData = {};
        
        formInputs.forEach(inputId => {
            if (!validateField(inputId)) {
                isValid = false;
            }
            const field = document.getElementById(inputId);
            formData[inputId] = field.value;
        });
        
        if (!isValid) {
            showNotification('Please fix the errors in the form', 'error');
            return;
        }
        
        // Format date and time
        const now = new Date();
        const submissionDate = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const submissionTime = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Display results
        resultContent.innerHTML = `
            <div class="result-item">
                <span class="result-label">Full Name:</span>
                <span class="result-value">${formData.name}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Email Address:</span>
                <span class="result-value">${formData.email}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Phone Number:</span>
                <span class="result-value">${formData.phone}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Subject:</span>
                <span class="result-value">${document.getElementById('subject').options[document.getElementById('subject').selectedIndex].text}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Message:</span>
                <span class="result-value">${formData.messageText}</span>
            </div>
            <div class="result-item">
                <span class="result-label">Submitted On:</span>
                <span class="result-value">${submissionDate} at ${submissionTime}</span>
            </div>
        `;
        
        // Clear form
        messageForm.reset();
        
        // Clear error messages
        formInputs.forEach(inputId => {
            document.getElementById(`${inputId}Error`).textContent = '';
        });
        
        showNotification('Message sent successfully!', 'success');
        
        // Scroll to results
        document.querySelector('.result-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Notification function
    function showNotification(message, type) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);