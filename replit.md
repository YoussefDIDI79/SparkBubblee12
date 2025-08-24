# SparkBubble - Web Development Agency Portfolio

## Overview

SparkBubble is a modern, interactive portfolio website for a web development agency. The project showcases the agency's services, skills, projects, and testimonials through a visually appealing single-page application. Built with Flask as the backend framework and vanilla JavaScript for frontend interactivity, the site features multilingual support (French/English), animated particle systems, smooth scrolling navigation, and responsive design optimized for all devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML, CSS, and JavaScript for optimal performance and simplicity
- **Modular CSS Design**: Organized into separate files (main.css, animations.css, responsive.css) for maintainability
- **Component-Based JavaScript**: Separate modules for animations, language management, particles, and main functionality
- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops
- **Animation System**: Custom intersection observer-based animations with scroll triggers and hover effects

### Backend Architecture
- **Flask Framework**: Lightweight Python web framework serving templates and handling form submissions
- **Template Engine**: Jinja2 templating for dynamic content rendering
- **Static File Serving**: CSS, JavaScript, and asset files served through Flask's static file handler
- **Environment Configuration**: Session secrets and configuration managed through environment variables

### Language System
- **Client-Side Translation**: JavaScript-based language switching between French and English
- **Translation Management**: Centralized translation object with nested keys for organized content management
- **Dynamic Content Updates**: Real-time language switching without page reloads

### Animation Framework
- **Particle System**: Canvas-based particle animation with mouse interaction for the hero section
- **Scroll Animations**: Intersection Observer API for performance-optimized scroll-triggered animations
- **CSS Transitions**: Hardware-accelerated animations using CSS transforms and opacity
- **Progressive Enhancement**: Animations that degrade gracefully on slower devices

### Contact System
- **Form Handling**: Server-side form processing with validation and error handling
- **AJAX Submission**: Asynchronous form submission with user feedback
- **Input Validation**: Both client-side and server-side validation for data integrity
- **Logging**: Server-side logging for form submissions and error tracking

## External Dependencies

### Frontend Libraries
- **Font Awesome 6.5.0**: Icon library for UI elements and service illustrations
- **Google Fonts (Inter)**: Modern typography with multiple font weights (300-700)

### Backend Framework
- **Flask**: Python web framework for routing and template rendering
- **Logging**: Python's built-in logging module for application monitoring

### Browser APIs
- **Intersection Observer API**: For efficient scroll-based animations
- **Canvas API**: For particle system rendering
- **Fetch API**: For asynchronous form submissions
- **Local Storage**: For language preference persistence (if implemented)

### Development Tools
- **CSS Custom Properties**: For consistent theming and easy maintenance
- **ES6+ JavaScript**: Modern JavaScript features for clean, maintainable code
- **Responsive Breakpoints**: CSS media queries for multi-device support

The architecture prioritizes performance, maintainability, and user experience while keeping dependencies minimal and focusing on web standards compliance.