// Language management system for SparkBubble website
class LanguageManager {
    constructor() {
        this.currentLang = 'fr';
        this.supportedLanguages = ['fr', 'en'];
        this.translations = {
            fr: {
                // Navigation
                'nav.home': 'Accueil',
                'nav.services': 'Services',
                'nav.skills': 'Compétences',
                'nav.projects': 'Projets',
                'nav.testimonials': 'Témoignages',
                'nav.contact': 'Contact',
                
                // Hero Section
                'hero.title': 'Nous nous spécialisons dans la création d\'expériences web exceptionnelles qui génèrent des résultats et inspirent l\'innovation',
                'hero.subtitle': 'Transformons vos idées numériques en réalité extraordinaire avec notre expertise en développement web moderne',
                'hero.cta': 'Découvrir nos services',
                
                // Services Section
                'services.title': 'Nos Services Numériques',
                'services.web-dev.title': 'Développement Web Sur Mesure',
                'services.web-dev.desc': 'Solutions web personnalisées construites à partir de zéro en utilisant des technologies de pointe. Développement full-stack avec des frameworks modernes et des performances optimisées.',
                'services.ui-ux.title': 'Design UI/UX',
                'services.ui-ux.desc': 'Design centré sur l\'utilisateur qui combine esthétique et fonctionnalité. Création d\'interfaces intuitives qui engagent les utilisateurs et stimulent les conversions.',
                'services.ecommerce.title': 'Solutions E-commerce',
                'services.ecommerce.desc': 'Développement complet de boutique en ligne avec intégration de paiement sécurisé. Plateformes e-commerce évolutives qui grandissent avec votre entreprise.',
                
                // Skills Section
                'skills.title': 'Nos Compétences',
                'skills.subtitle': 'Expertise dans les technologies web modernes et les outils, illustrée avec des niveaux de compétence.',
                
                // Projects Section
                'projects.title': 'Nos Projets',
                'projects.view-project': 'Voir le Projet',
                
                // Testimonials Section
                'testimonials.title': 'Écoutez les témoignages de nos clients satisfaits !',
                'testimonials.role.marketing-director': 'Directrice Marketing',
                'testimonials.role.ceo': 'CEO StartupTech',
                'testimonials.role.founder': 'Fondatrice EcoShop',
                
                // Contact Section
                'contact.title': 'Contactez-nous',
                'contact.subtitle': 'Prêt à donner vie à votre projet ? Contactez-nous dès aujourd\'hui !',
                'contact.form.name': 'Nom',
                'contact.form.email': 'Email',
                'contact.form.message': 'Message',
                'contact.form.submit': 'Envoyer le message',
                'contact.form.name-placeholder': 'Votre nom',
                'contact.form.email-placeholder': 'votre@email.com',
                'contact.form.message-placeholder': 'Parlez-nous de votre projet...',
                'contact.info.email': 'Email',
                'contact.info.phone': 'Téléphone',
                'contact.info.address': 'Adresse',
                'contact.address': '123 Rue de l\'Innovation, 75001 Paris, France',
                
                // Footer
                'footer.description': 'Agence de développement web moderne',
                'footer.quick-links': 'Liens rapides',
                'footer.follow-us': 'Suivez-nous',
                'footer.rights': 'Tous droits réservés.',
                
                // Messages
                'message.sending': 'Envoi...',
                'message.success': 'Message envoyé avec succès !',
                'message.error': 'Erreur lors de l\'envoi. Veuillez réessayer.',
                'message.validation.required': 'Ce champ est requis',
                'message.validation.email': 'Veuillez entrer un email valide'
            },
            en: {
                // Navigation
                'nav.home': 'Home',
                'nav.services': 'Services',
                'nav.skills': 'Skills',
                'nav.projects': 'Projects',
                'nav.testimonials': 'Testimonials',
                'nav.contact': 'Contact',
                
                // Hero Section
                'hero.title': 'We specialize in crafting exceptional web experiences that drive results and inspire innovation',
                'hero.subtitle': 'Transform your digital ideas into extraordinary reality with our modern web development expertise',
                'hero.cta': 'Discover our services',
                
                // Services Section
                'services.title': 'Our Digital Services',
                'services.web-dev.title': 'Custom Web Development',
                'services.web-dev.desc': 'Tailored web solutions built from scratch using cutting-edge technologies. Full-stack development with modern frameworks and optimized performance.',
                'services.ui-ux.title': 'UI/UX Design',
                'services.ui-ux.desc': 'User-centered design that combines aesthetics with functionality. Creating intuitive interfaces that engage users and drive conversions.',
                'services.ecommerce.title': 'E-commerce Solutions',
                'services.ecommerce.desc': 'Complete online store development with secure payment integration. Scalable e-commerce platforms that grow with your business.',
                
                // Skills Section
                'skills.title': 'Our Skills',
                'skills.subtitle': 'Expertise in modern web technologies and tools, illustrated with proficiency levels.',
                
                // Projects Section
                'projects.title': 'Our Projects',
                'projects.view-project': 'View Project',
                
                // Testimonials Section
                'testimonials.title': 'Hear stories straight from the people we helped!',
                'testimonials.role.marketing-director': 'Marketing Director',
                'testimonials.role.ceo': 'CEO StartupTech',
                'testimonials.role.founder': 'Founder EcoShop',
                
                // Contact Section
                'contact.title': 'Contact Us',
                'contact.subtitle': 'Ready to bring your project to life? Contact us today!',
                'contact.form.name': 'Name',
                'contact.form.email': 'Email',
                'contact.form.message': 'Message',
                'contact.form.submit': 'Send message',
                'contact.form.name-placeholder': 'Your name',
                'contact.form.email-placeholder': 'your@email.com',
                'contact.form.message-placeholder': 'Tell us about your project...',
                'contact.info.email': 'Email',
                'contact.info.phone': 'Phone',
                'contact.info.address': 'Address',
                'contact.address': '123 Innovation Street, 75001 Paris, France',
                
                // Footer
                'footer.description': 'Modern web development agency',
                'footer.quick-links': 'Quick Links',
                'footer.follow-us': 'Follow Us',
                'footer.rights': 'All rights reserved.',
                
                // Messages
                'message.sending': 'Sending...',
                'message.success': 'Message sent successfully!',
                'message.error': 'Error sending message. Please try again.',
                'message.validation.required': 'This field is required',
                'message.validation.email': 'Please enter a valid email'
            }
        };
        
        this.init();
    }

    init() {
        this.loadSavedLanguage();
        this.bindEvents();
        this.updateLanguage(this.currentLang);
    }

    loadSavedLanguage() {
        const savedLang = localStorage.getItem('sparkbubble-language');
        if (savedLang && this.supportedLanguages.includes(savedLang)) {
            this.currentLang = savedLang;
        }
    }

    bindEvents() {
        // Language toggle buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                if (this.supportedLanguages.includes(lang)) {
                    this.switchLanguage(lang);
                }
            });
        });

        // Auto-detect browser language on first visit
        if (!localStorage.getItem('sparkbubble-language')) {
            const browserLang = navigator.language.split('-')[0];
            if (this.supportedLanguages.includes(browserLang)) {
                this.currentLang = browserLang;
            }
        }
    }

    switchLanguage(lang) {
        if (lang !== this.currentLang) {
            this.currentLang = lang;
            this.updateLanguage(lang);
            this.saveLanguagePreference(lang);
            this.triggerLanguageChangeEvent(lang);
        }
    }

    updateLanguage(lang) {
        // Update language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // Update document language attribute
        document.documentElement.lang = lang;

        // Update all translatable elements using data attributes
        this.updateDataAttributes(lang);

        // Update elements using translation keys
        this.updateTranslationKeys(lang);

        // Update form placeholders
        this.updateFormPlaceholders(lang);

        // Update page metadata
        this.updatePageMetadata(lang);

        // Trigger custom event for other components
        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));
    }

    updateDataAttributes(lang) {
        // Update elements with data-fr and data-en attributes
        document.querySelectorAll('[data-fr][data-en]').forEach(element => {
            const translation = element.getAttribute(`data-${lang}`);
            if (translation) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
    }

    updateTranslationKeys(lang) {
        // Update elements with data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.getTranslation(key, lang);
            if (translation) {
                element.textContent = translation;
            }
        });
    }

    updateFormPlaceholders(lang) {
        // Update form placeholders specifically
        const placeholderMappings = {
            name: `contact.form.name-placeholder`,
            email: `contact.form.email-placeholder`,
            message: `contact.form.message-placeholder`
        };

        Object.entries(placeholderMappings).forEach(([field, key]) => {
            const element = document.querySelector(`[name="${field}"]`);
            if (element) {
                element.placeholder = this.getTranslation(key, lang);
            }
        });
    }

    updatePageMetadata(lang) {
        // Update page title
        const titles = {
            fr: 'SparkBubble - Agence de Développement Web',
            en: 'SparkBubble - Web Development Agency'
        };
        document.title = titles[lang];

        // Update meta description
        const descriptions = {
            fr: 'SparkBubble - Agence spécialisée dans le développement web moderne et l\'innovation numérique',
            en: 'SparkBubble - Agency specialized in modern web development and digital innovation'
        };
        
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.content = descriptions[lang];
        }

        // Update Open Graph tags if they exist
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) {
            ogTitle.content = titles[lang];
        }

        const ogDescription = document.querySelector('meta[property="og:description"]');
        if (ogDescription) {
            ogDescription.content = descriptions[lang];
        }
    }

    getTranslation(key, lang = null) {
        const language = lang || this.currentLang;
        const keys = key.split('.');
        let translation = this.translations[language];
        
        for (const k of keys) {
            if (translation && typeof translation === 'object') {
                translation = translation[k];
            } else {
                return key; // Return key if translation not found
            }
        }
        
        return translation || key;
    }

    saveLanguagePreference(lang) {
        localStorage.setItem('sparkbubble-language', lang);
    }

    getCurrentLanguage() {
        return this.currentLang;
    }

    triggerLanguageChangeEvent(lang) {
        // Custom event for other components to listen to
        const event = new CustomEvent('sparkbubbleLanguageChange', {
            detail: {
                language: lang,
                translations: this.translations[lang]
            }
        });
        document.dispatchEvent(event);
    }

    // Method to add new translations dynamically
    addTranslations(lang, translations) {
        if (this.translations[lang]) {
            this.translations[lang] = { ...this.translations[lang], ...translations };
        } else {
            this.translations[lang] = translations;
        }
    }

    // Method to get all translations for current language
    getAllTranslations(lang = null) {
        const language = lang || this.currentLang;
        return this.translations[language] || {};
    }

    // Format date according to current language
    formatDate(date, options = {}) {
        const locales = {
            fr: 'fr-FR',
            en: 'en-US'
        };
        
        return new Intl.DateTimeFormat(locales[this.currentLang], options).format(date);
    }

    // Format number according to current language
    formatNumber(number, options = {}) {
        const locales = {
            fr: 'fr-FR',
            en: 'en-US'
        };
        
        return new Intl.NumberFormat(locales[this.currentLang], options).format(number);
    }

    // Get direction for current language (for RTL support if needed)
    getDirection() {
        // Currently both French and English are LTR
        return 'ltr';
    }

    // Pluralization helper
    pluralize(count, key) {
        const pluralRules = new Intl.PluralRule(this.currentLang === 'fr' ? 'fr' : 'en');
        const rule = pluralRules.select(count);
        
        const pluralKey = `${key}.${rule}`;
        return this.getTranslation(pluralKey).replace('{{count}}', count);
    }
}

// Utility functions for easy access
window.t = function(key) {
    return window.languageManager ? window.languageManager.getTranslation(key) : key;
};

window.setLanguage = function(lang) {
    if (window.languageManager) {
        window.languageManager.switchLanguage(lang);
    }
};

window.getCurrentLanguage = function() {
    return window.languageManager ? window.languageManager.getCurrentLanguage() : 'fr';
};

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
    
    // Listen for language change events from other components
    document.addEventListener('sparkbubbleLanguageChange', (e) => {
        console.log('Language changed to:', e.detail.language);
        
        // Update any dynamic content that might need language updates
        updateDynamicContent(e.detail.language);
    });
    
    console.log('Language system initialized! 🌐');
});

// Function to update dynamic content when language changes
function updateDynamicContent(lang) {
    // Update form validation messages
    updateFormValidationMessages(lang);
    
    // Update any AJAX loaded content
    updateAjaxContent(lang);
    
    // Update date/time displays
    updateDateTimeDisplays(lang);
}

function updateFormValidationMessages(lang) {
    const validationMessages = {
        fr: {
            required: 'Ce champ est requis',
            email: 'Veuillez entrer un email valide',
            minLength: 'Ce champ doit contenir au moins {{min}} caractères',
            maxLength: 'Ce champ ne peut pas dépasser {{max}} caractères'
        },
        en: {
            required: 'This field is required',
            email: 'Please enter a valid email',
            minLength: 'This field must contain at least {{min}} characters',
            maxLength: 'This field cannot exceed {{max}} characters'
        }
    };
    
    // Store validation messages for use in form validation
    window.validationMessages = validationMessages[lang];
}

function updateAjaxContent(lang) {
    // Update any content that was loaded via AJAX
    // This would be called when language changes
}

function updateDateTimeDisplays(lang) {
    // Update any date/time displays on the page
    document.querySelectorAll('[data-date]').forEach(element => {
        const date = new Date(element.dataset.date);
        element.textContent = window.languageManager.formatDate(date, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    });
}

// Export for external use
window.LanguageManager = LanguageManager;
