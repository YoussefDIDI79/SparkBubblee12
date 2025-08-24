// SparkBubble 2025 - Language Management System

class LanguageManager {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {};
        this.init();
    }

    init() {
        this.loadTranslations();
        this.setupLanguageToggle();
        this.setInitialLanguage();
        this.updatePlaceholders();
        console.log('🌐 Language system initialized!');
    }

    loadTranslations() {
        this.translations = {
            fr: {
                // Navigation
                nav: {
                    home: 'Accueil',
                    about: 'À Propos',
                    services: 'Services',
                    projects: 'Projets',
                    process: 'Processus',
                    testimonials: 'Témoignages',
                    contact: 'Contact',
                    cta: 'Commencer un projet'
                },
                
                // Hero Section
                hero: {
                    badge: '🚀 Solutions Web Innovantes',
                    title: {
                        part1: 'Créons ensemble votre',
                        part2: 'présence numérique',
                        part3: 'exceptionnelle'
                    },
                    description: 'Transformez vos idées en expériences web captivantes avec notre expertise technique et créative. Des sites web aux applications complexes, nous donnons vie à vos projets numériques.',
                    buttons: {
                        primary: 'Voir nos réalisations',
                        secondary: 'Découvrir notre équipe'
                    },
                    stats: {
                        projects: 'Projets réalisés',
                        clients: 'Clients satisfaits',
                        experience: 'Années d\'expérience'
                    }
                },

                // About Section
                about: {
                    badge: 'À propos de nous',
                    title: 'Votre partenaire digital de confiance',
                    description: 'Depuis 2019, SparkBubble accompagne les entreprises dans leur transformation digitale. Notre équipe passionnée combine expertise technique et vision créative pour créer des solutions web qui font la différence.',
                    features: {
                        innovation: {
                            title: 'Innovation Continue',
                            description: 'Nous adoptons les dernières technologies'
                        },
                        team: {
                            title: 'Équipe Experte',
                            description: 'Des professionnels dédiés à votre succès'
                        },
                        quality: {
                            title: 'Passion & Qualité',
                            description: 'Chaque projet est unique et soigné'
                        }
                    }
                },

                // Services Section
                services: {
                    badge: 'Nos services',
                    title: 'Solutions complètes pour votre succès digital',
                    description: 'De la conception à la mise en ligne, nous maîtrisons toute la chaîne de développement web',
                    items: {
                        web: {
                            title: 'Développement Web',
                            description: 'Sites web modernes, applications web performantes et solutions sur-mesure développées avec les dernières technologies.'
                        },
                        design: {
                            title: 'Design UI/UX',
                            description: 'Interfaces utilisateur intuitives et expériences digitales mémorables qui convertissent vos visiteurs en clients.',
                            badge: 'Populaire'
                        },
                        ecommerce: {
                            title: 'E-commerce',
                            description: 'Boutiques en ligne performantes avec intégration de paiement sécurisé et gestion complète des commandes.'
                        },
                        mobile: {
                            title: 'Applications Mobiles',
                            description: 'Applications mobiles natives et hybrides pour iOS et Android, optimisées pour la performance.'
                        },
                        seo: {
                            title: 'SEO & Marketing',
                            description: 'Optimisation pour les moteurs de recherche et stratégies marketing digital pour maximiser votre visibilité.'
                        },
                        hosting: {
                            title: 'Hébergement & Maintenance',
                            description: 'Solutions d\'hébergement sécurisées et maintenance continue pour garantir les performances de votre site.'
                        }
                    }
                },

                // Projects Section
                projects: {
                    badge: 'Portfolio',
                    title: 'Nos réalisations récentes',
                    description: 'Découvrez quelques-uns de nos projets les plus réussis',
                    filter: {
                        all: 'Tout',
                        web: 'Web',
                        ecommerce: 'E-commerce',
                        mobile: 'Mobile'
                    },
                    items: {
                        dental: {
                            category: 'Site Web',
                            title: 'SourireCare Dental',
                            description: 'Site web moderne pour une clinique dentaire avec système de prise de rendez-vous en ligne'
                        },
                        fashion: {
                            category: 'E-commerce',
                            title: 'Boutique Mode Éthique',
                            description: 'Plateforme e-commerce complète avec gestion des stocks et paiements sécurisés',
                            badge: 'Projet vedette'
                        },
                        agency: {
                            category: 'Application Web',
                            title: 'BoxMedia Agency',
                            description: 'Dashboard administratif et site vitrine pour agence de communication'
                        },
                        fitness: {
                            category: 'Application Mobile',
                            title: 'FitTracker Pro',
                            description: 'Application de fitness avec suivi des performances et coaching personnalisé'
                        }
                    },
                    cta: 'Voir tous nos projets'
                },

                // Process Section
                process: {
                    badge: 'Notre méthode',
                    title: 'Un processus éprouvé pour votre succès',
                    description: 'Chaque projet suit une méthodologie rigoureuse pour garantir des résultats exceptionnels',
                    steps: {
                        discovery: {
                            title: 'Découverte & Analyse',
                            description: 'Nous analysons vos besoins, votre marché et définissons ensemble les objectifs du projet'
                        },
                        design: {
                            title: 'Design & Prototypage',
                            description: 'Création des maquettes, wireframes et prototypes interactifs pour valider l\'expérience utilisateur'
                        },
                        development: {
                            title: 'Développement',
                            description: 'Codage avec les meilleures pratiques, tests rigoureux et intégration continue'
                        },
                        launch: {
                            title: 'Lancement & Suivi',
                            description: 'Mise en ligne, formation et accompagnement continu pour garantir votre succès'
                        }
                    }
                },

                // Testimonials Section
                testimonials: {
                    badge: 'Témoignages',
                    title: 'Ce que disent nos clients',
                    description: 'Leurs succès sont notre plus belle récompense',
                    items: {
                        marie: {
                            text: 'SparkBubble a transformé notre vision en un site web exceptionnel. L\'équipe a su comprendre nos besoins spécifiques et a livré bien au-delà de nos attentes. Le processus était fluide et professionnel du début à la fin.',
                            author: 'Marie Dubois',
                            position: 'Directrice Marketing - TechCorp'
                        },
                        jean: {
                            text: 'Travailler avec SparkBubble a été un véritable game-changer pour notre business. Leur expertise technique combinée à leur créativité nous a permis de nous démarquer significativement de la concurrence. Les résultats sont impressionnants !',
                            author: 'Jean Martin',
                            position: 'CEO - StartupTech',
                            badge: 'Témoignage vedette'
                        },
                        sophie: {
                            text: 'J\'avais des attentes très élevées pour mon site e-commerce, et ils les ont complètement dépassées ! De la stratégie à l\'exécution, chaque détail était parfait. Je recommande vivement SparkBubble à tous mes contacts.',
                            author: 'Sophie Laurent',
                            position: 'Fondatrice - EcoShop'
                        }
                    }
                },

                // Contact Section
                contact: {
                    badge: 'Contactez-nous',
                    title: 'Prêt à démarrer votre projet ?',
                    description: 'Parlons de votre vision et créons ensemble quelque chose d\'extraordinaire. Notre équipe est là pour vous accompagner.',
                    info: {
                        email: 'Email',
                        phone: 'Téléphone',
                        office: 'Bureau',
                        address: '123 Rue de l\'Innovation, 75001 Paris'
                    },
                    form: {
                        name: 'Nom',
                        email: 'Email',
                        company: 'Entreprise',
                        service: 'Service souhaité',
                        message: 'Message',
                        placeholders: {
                            name: 'Votre nom',
                            email: 'votre@email.com',
                            company: 'Nom de votre entreprise (optionnel)',
                            service: 'Sélectionnez un service',
                            message: 'Parlez-nous de votre projet...'
                        },
                        services: {
                            web: 'Développement Web',
                            design: 'Design UI/UX',
                            ecommerce: 'E-commerce',
                            mobile: 'Application Mobile',
                            other: 'Autre'
                        },
                        submit: 'Envoyer le message',
                        sending: 'Envoi en cours...',
                        success: 'Message envoyé avec succès !',
                        error: 'Erreur lors de l\'envoi. Veuillez réessayer.'
                    }
                },

                // Footer
                footer: {
                    description: 'Votre partenaire digital pour des solutions web innovantes et performantes',
                    sections: {
                        services: 'Services',
                        company: 'Entreprise',
                        contact: 'Contact'
                    },
                    links: {
                        about: 'À Propos',
                        process: 'Notre Processus',
                        portfolio: 'Portfolio',
                        legal: 'Mentions légales',
                        privacy: 'Politique de confidentialité'
                    },
                    copyright: '© 2025 SparkBubble. Tous droits réservés.'
                }
            },
            
            en: {
                // Navigation
                nav: {
                    home: 'Home',
                    about: 'About',
                    services: 'Services',
                    projects: 'Projects',
                    process: 'Process',
                    testimonials: 'Testimonials',
                    contact: 'Contact',
                    cta: 'Start a project'
                },
                
                // Hero Section
                hero: {
                    badge: '🚀 Innovative Web Solutions',
                    title: {
                        part1: 'Let\'s create your',
                        part2: 'digital presence',
                        part3: 'exceptional'
                    },
                    description: 'Transform your ideas into captivating web experiences with our technical and creative expertise. From websites to complex applications, we bring your digital projects to life.',
                    buttons: {
                        primary: 'View our work',
                        secondary: 'Meet our team'
                    },
                    stats: {
                        projects: 'Projects completed',
                        clients: 'Happy clients',
                        experience: 'Years of experience'
                    }
                },

                // About Section
                about: {
                    badge: 'About us',
                    title: 'Your trusted digital partner',
                    description: 'Since 2019, SparkBubble has been helping companies with their digital transformation. Our passionate team combines technical expertise and creative vision to create web solutions that make a difference.',
                    features: {
                        innovation: {
                            title: 'Continuous Innovation',
                            description: 'We adopt the latest technologies'
                        },
                        team: {
                            title: 'Expert Team',
                            description: 'Professionals dedicated to your success'
                        },
                        quality: {
                            title: 'Passion & Quality',
                            description: 'Each project is unique and carefully crafted'
                        }
                    }
                },

                // Services Section
                services: {
                    badge: 'Our services',
                    title: 'Complete solutions for your digital success',
                    description: 'From design to deployment, we master the entire web development chain',
                    items: {
                        web: {
                            title: 'Web Development',
                            description: 'Modern websites, high-performance web applications and custom solutions developed with the latest technologies.'
                        },
                        design: {
                            title: 'UI/UX Design',
                            description: 'Intuitive user interfaces and memorable digital experiences that convert your visitors into customers.',
                            badge: 'Popular'
                        },
                        ecommerce: {
                            title: 'E-commerce',
                            description: 'High-performance online stores with secure payment integration and complete order management.'
                        },
                        mobile: {
                            title: 'Mobile Apps',
                            description: 'Native and hybrid mobile applications for iOS and Android, optimized for performance.'
                        },
                        seo: {
                            title: 'SEO & Marketing',
                            description: 'Search engine optimization and digital marketing strategies to maximize your visibility.'
                        },
                        hosting: {
                            title: 'Hosting & Maintenance',
                            description: 'Secure hosting solutions and continuous maintenance to guarantee your site\'s performance.'
                        }
                    }
                },

                // Projects Section
                projects: {
                    badge: 'Portfolio',
                    title: 'Our recent work',
                    description: 'Discover some of our most successful projects',
                    filter: {
                        all: 'All',
                        web: 'Web',
                        ecommerce: 'E-commerce',
                        mobile: 'Mobile'
                    },
                    items: {
                        dental: {
                            category: 'Website',
                            title: 'SourireCare Dental',
                            description: 'Modern website for a dental clinic with online appointment booking system'
                        },
                        fashion: {
                            category: 'E-commerce',
                            title: 'Ethical Fashion Store',
                            description: 'Complete e-commerce platform with inventory management and secure payments',
                            badge: 'Featured'
                        },
                        agency: {
                            category: 'Web App',
                            title: 'BoxMedia Agency',
                            description: 'Administrative dashboard and showcase site for communication agency'
                        },
                        fitness: {
                            category: 'Mobile App',
                            title: 'FitTracker Pro',
                            description: 'Fitness app with performance tracking and personalized coaching'
                        }
                    },
                    cta: 'View all projects'
                },

                // Process Section
                process: {
                    badge: 'Our method',
                    title: 'A proven process for your success',
                    description: 'Each project follows a rigorous methodology to guarantee exceptional results',
                    steps: {
                        discovery: {
                            title: 'Discovery & Analysis',
                            description: 'We analyze your needs, your market and define the project objectives together'
                        },
                        design: {
                            title: 'Design & Prototyping',
                            description: 'Creation of mockups, wireframes and interactive prototypes to validate user experience'
                        },
                        development: {
                            title: 'Development',
                            description: 'Coding with best practices, rigorous testing and continuous integration'
                        },
                        launch: {
                            title: 'Launch & Monitoring',
                            description: 'Go-live, training and continuous support to guarantee your success'
                        }
                    }
                },

                // Testimonials Section
                testimonials: {
                    badge: 'Testimonials',
                    title: 'What our clients say',
                    description: 'Their success is our greatest reward',
                    items: {
                        marie: {
                            text: 'SparkBubble transformed our vision into an exceptional website. The team understood our specific needs and delivered well beyond our expectations. The process was smooth and professional from start to finish.',
                            author: 'Marie Dubois',
                            position: 'Marketing Director - TechCorp'
                        },
                        jean: {
                            text: 'Working with SparkBubble was a real game-changer for our business. Their technical expertise combined with their creativity allowed us to significantly stand out from the competition. The results are impressive!',
                            author: 'Jean Martin',
                            position: 'CEO - StartupTech',
                            badge: 'Featured'
                        },
                        sophie: {
                            text: 'I had very high expectations for my e-commerce site, and they completely exceeded them! From strategy to execution, every detail was perfect. I highly recommend SparkBubble to all my contacts.',
                            author: 'Sophie Laurent',
                            position: 'Founder - EcoShop'
                        }
                    }
                },

                // Contact Section
                contact: {
                    badge: 'Contact us',
                    title: 'Ready to start your project?',
                    description: 'Let\'s talk about your vision and create something extraordinary together. Our team is here to support you.',
                    info: {
                        email: 'Email',
                        phone: 'Phone',
                        office: 'Office',
                        address: '123 Innovation Street, 75001 Paris'
                    },
                    form: {
                        name: 'Name',
                        email: 'Email',
                        company: 'Company',
                        service: 'Desired service',
                        message: 'Message',
                        placeholders: {
                            name: 'Your name',
                            email: 'your@email.com',
                            company: 'Your company name (optional)',
                            service: 'Select a service',
                            message: 'Tell us about your project...'
                        },
                        services: {
                            web: 'Web Development',
                            design: 'UI/UX Design',
                            ecommerce: 'E-commerce',
                            mobile: 'Mobile App',
                            other: 'Other'
                        },
                        submit: 'Send message',
                        sending: 'Sending...',
                        success: 'Message sent successfully!',
                        error: 'Error sending message. Please try again.'
                    }
                },

                // Footer
                footer: {
                    description: 'Your digital partner for innovative and high-performance web solutions',
                    sections: {
                        services: 'Services',
                        company: 'Company',
                        contact: 'Contact'
                    },
                    links: {
                        about: 'About',
                        process: 'Our Process',
                        portfolio: 'Portfolio',
                        legal: 'Legal notice',
                        privacy: 'Privacy policy'
                    },
                    copyright: '© 2025 SparkBubble. All rights reserved.'
                }
            }
        };
    }

    setupLanguageToggle() {
        const langButtons = document.querySelectorAll('.lang-btn');
        
        langButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetLang = button.getAttribute('data-lang');
                
                if (targetLang !== this.currentLanguage) {
                    this.switchLanguage(targetLang);
                    this.updateActiveButton(button);
                }
            });
        });
    }

    switchLanguage(language) {
        this.currentLanguage = language;
        this.updateContent();
        this.updatePlaceholders();
        this.saveLanguagePreference(language);
        
        // Update HTML lang attribute
        document.documentElement.lang = language;
    }

    updateContent() {
        const elements = document.querySelectorAll('[data-fr], [data-en]');
        
        elements.forEach(element => {
            const text = element.getAttribute(`data-${this.currentLanguage}`);
            if (text) {
                element.textContent = text;
            }
        });
    }

    updatePlaceholders() {
        const inputs = document.querySelectorAll('[data-placeholder-fr], [data-placeholder-en]');
        
        inputs.forEach(input => {
            const placeholder = input.getAttribute(`data-placeholder-${this.currentLanguage}`);
            if (placeholder) {
                input.placeholder = placeholder;
            }
        });

        // Update select options
        const selects = document.querySelectorAll('select[name="service"]');
        selects.forEach(select => {
            const options = select.querySelectorAll('option');
            options.forEach(option => {
                const value = option.value;
                if (value && this.translations[this.currentLanguage].contact.form.services[value]) {
                    option.textContent = this.translations[this.currentLanguage].contact.form.services[value];
                } else if (value === '') {
                    option.textContent = this.translations[this.currentLanguage].contact.form.placeholders.service;
                }
            });
        });
    }

    updateActiveButton(activeButton) {
        const langButtons = document.querySelectorAll('.lang-btn');
        
        langButtons.forEach(button => {
            button.classList.remove('active');
        });
        
        activeButton.classList.add('active');
    }

    setInitialLanguage() {
        // Check for saved preference
        const savedLang = this.getLanguagePreference();
        if (savedLang && (savedLang === 'fr' || savedLang === 'en')) {
            this.currentLanguage = savedLang;
        } else {
            // Detect browser language
            const browserLang = navigator.language || navigator.userLanguage;
            this.currentLanguage = browserLang.startsWith('fr') ? 'fr' : 'en';
        }
        
        // Update active button
        const activeButton = document.querySelector(`.lang-btn[data-lang="${this.currentLanguage}"]`);
        if (activeButton) {
            this.updateActiveButton(activeButton);
        }
        
        // Update content
        this.updateContent();
    }

    saveLanguagePreference(language) {
        try {
            localStorage.setItem('sparkbubble_language', language);
        } catch (error) {
            // Handle localStorage not available
            console.warn('LocalStorage not available');
        }
    }

    getLanguagePreference() {
        try {
            return localStorage.getItem('sparkbubble_language');
        } catch (error) {
            // Handle localStorage not available
            return null;
        }
    }

    // Public method to get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }

    // Public method to get translation
    getTranslation(key, language = null) {
        const lang = language || this.currentLanguage;
        const keys = key.split('.');
        let translation = this.translations[lang];
        
        for (const k of keys) {
            if (translation && translation[k]) {
                translation = translation[k];
            } else {
                return key; // Return key if translation not found
            }
        }
        
        return translation;
    }

    // Method to update form messages dynamically
    updateFormMessages() {
        const submitBtn = document.querySelector('.submit-btn .btn-text');
        const sendingText = this.getTranslation('contact.form.sending');
        const submitText = this.getTranslation('contact.form.submit');
        
        if (submitBtn) {
            // Store original text for form submission
            submitBtn.setAttribute('data-original', submitText);
            submitBtn.setAttribute('data-sending', sendingText);
        }
    }

    // Method to show notification in current language
    showNotification(messageKey, type = 'info') {
        const message = this.getTranslation(messageKey);
        
        if (window.sparkBubbleApp && window.sparkBubbleApp.showNotification) {
            window.sparkBubbleApp.showNotification(message, type);
        }
    }
}

// Initialize language manager
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});

// Export for potential external use
window.LanguageManager = LanguageManager;