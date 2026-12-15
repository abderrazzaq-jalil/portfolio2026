const projects = [
      
      {
        id: 'ex-1',
        number: 'EXHIBIT I',
        category: 'fullstack',
        circa: 'MMXXV',
        title: {
          en: 'SignBridge - AI-Powered Sign Language Recognition',
          fr: 'SignBridge - Reconnaissance intelligente de la langue des signes'
        },
        medium: {
          en: 'Computer Vision, Deep Learning & Full-Stack Development',
          fr: 'Vision par ordinateur, Deep Learning & Développement Full-Stack'
        },
        summary: {
          en: 'AI-powered platform for real-time French Sign Language recognition.',
          fr: 'Plateforme intelligente de reconnaissance en temps réel de la langue des signes française.'
        },
        details: {
          en: 'Design and development of an intelligent application for French Sign Language (LSF) recognition. Combining real-time hand tracking, landmark-based feature extraction, and deep learning models (BiLSTM and CTC) to recognize isolated signs and continuous sign sequences. Interactive interface providing live predictions, confidence scores, and dataset analytics.',
          fr: 'Conception et développement d\'une application intelligente dédiée à la reconnaissance de la Langue des Signes Française (LSF). Association du suivi des mains en temps réel, de l\'extraction de caractéristiques et de modèles de Deep Learning (BiLSTM et CTC) pour reconnaître des signes isolés et des séquences continues. Interface interactive offrant des prédictions en direct, des scores de confiance et des outils d\'analyse des données.'
        },
        images: [
          {
            url: 'signbridg1.png',
            caption: { en: 'AI-powered platform for real-time French Sign Language recognition.', fr: 'Plateforme intelligente de reconnaissance en temps réel de la langue des signes française.' }
          }
        ],
        architecture: {
          title: { en: 'SYSTEM ARCHITECTURE • MULTI-ROLE FLOW', fr: 'ARCHITECTURE SYSTÈME • FLUX MULTI-RÔLES' },
          nodes: [
            { title: 'CLIENT UI', sub: 'Next.js & React' },
            { title: 'RBAC LAYER', sub: '4 Specialized Roles' },
            { title: 'DATA STORE', sub: 'PostgreSQL' }
          ]
        },
        tags: ['React.js', 'Python', 'FastAPI', 'MediaPipe', 'PyTorch', 'OpenCV'],
        githubUrl: 'https://github.com/abderrazzaq-jalil/SignBridge'
      },
      {
        id: 'ex-2',
        number: 'EXHIBIT I',
        category: 'fullstack',
        circa: 'MMXXV',
        title: {
          en: 'Smart422 - Golf & Agronomy Platform',
          fr: 'Smart422 - Plateforme Golf & Agronomie'
        },
        medium: {
          en: 'Next.js & Multi-role Architecture',
          fr: 'Next.js & Architecture Multi-rôles'
        },
        summary: {
          en: 'Management and analytics platform for golf and agronomy operations.',
          fr: 'Plateforme de gestion et d\'analyse pour les opérations de golf et d\'agronomie.'
        },
        details: {
          en: 'Functional analysis and full-stack development for club digitization. Multi-role system allowing users to operate as Agronomy, Golf Operations, Operations, or Greenkeeping with customized specialized modules.',
          fr: 'Analyse fonctionnelle et développement full-stack pour la digitalisation des clubs. Système multi-rôles avec modules spécialisés (Agronomie, Golf, Opérations et Greenkeeping).'
        },
        images: [
          {
            url: 'smart1.png',
            caption: { en: 'Agronomy soil analysis and turf management dashboard.', fr: 'Tableau de bord d\'analyse des sols et gestion du gazon.' }
          },
          {
            url: 'smart2.png',
            caption: { en: 'Agronomy soil analysis and turf management dashboard.', fr: 'Tableau de bord d\'analyse des sols et gestion du gazon.' }
          },
          
          {
            url: 'smart5.png',
            caption: { en: 'Agronomy soil analysis and turf management dashboard.', fr: 'Tableau de bord d\'analyse des sols et gestion du gazon.' }
          },
          {
            url: 'smart6.png',
            caption: { en: 'Agronomy soil analysis and turf management dashboard.', fr: 'Tableau de bord d\'analyse des sols et gestion du gazon.' }
          },
          {
            url: 'smart7.png',
            caption: { en: 'Agronomy soil analysis and turf management dashboard.', fr: 'Tableau de bord d\'analyse des sols et gestion du gazon.' }
          }
        ],
        architecture: {
          title: { en: 'SYSTEM ARCHITECTURE • MULTI-ROLE FLOW', fr: 'ARCHITECTURE SYSTÈME • FLUX MULTI-RÔLES' },
          nodes: [
            { title: 'CLIENT UI', sub: 'Next.js & React' },
            { title: 'RBAC LAYER', sub: '4 Specialized Roles' },
            { title: 'DATA STORE', sub: 'PostgreSQL' }
          ]
        },
        tags: ['Next.js', 'node.js', 'PostgreSQL'],
        liveUrl: 'https://smart422.com',
        githubUrl: 'https://github.com/abderrazzaq-jalil/Smart422-project'
      },
      {
        id: 'ex-3',
        number: 'EXHIBIT II',
        category: 'fullstack',
        circa: 'MMXXV',
        title: {
          en: 'PFE - University Teaching Workload Management',
          fr: 'PFE - Gestion et Suivi du Volume Horaire des Enseignants'
        },
        medium: {
          en: 'Next.js, Django & PostgreSQL',
          fr: 'Next.js, Django & PostgreSQL'
        },
        summary: {
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },
        details: {
          en: 'Graduation project developed to facilitate the organization and monitoring of teaching workloads within the Faculty of Sciences of Meknes. The platform centralizes teaching schedules, course assignments, and hourly workloads, providing tools to track teaching hours and monitor their distribution.',
          fr: 'Projet de fin d’études réalisé pour faciliter l’organisation et le suivi du volume horaire des enseignants au sein de la Faculté des Sciences de Meknès. La plateforme centralise les emplois du temps, les affectations des cours et les charges horaires, tout en permettant de suivre les heures effectuées et leur répartition.'
        },
        images: [
          {
            url: 'welcome.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'dashboard_admin.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'emploi_enseignant.png',
            caption:
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'enseignant_dashboard.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'emploi_etudiant.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'previsions.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'repartition.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          },
          {
            url: 'statistiques.png',
            caption: 
{
          en: 'Web platform for organizing and monitoring university teachers’ teaching hours.',
          fr: 'Plateforme web dédiée à l’organisation et au suivi du volume horaire des enseignants universitaires.'
        },          }
        ],
        architecture: {
          title: { en: 'SYSTEM ARCHITECTURE • FULL-STACK WEB PLATFORM', fr: 'ARCHITECTURE SYSTÈME • MOBILE & MOTEUR IA' },
          nodes: [
            { title: 'FRONTEND', sub: 'Next.js' },
      { title: 'BACKEND', sub: 'Django / Python' },
      { title: 'DATABASE', sub: 'PostgreSQL' }
          ]
        },
  tags: ['Next.js', 'Django', 'Python', 'PostgreSQL'],
        liveUrl: '#',
        githubUrl: 'https://github.com/abderrazzaq-jalil/vh'
      },
      {
        id: 'ex-3',
        number: 'EXHIBIT II',
        category: 'ai',
        circa: 'MMXXV',
        title: {
          en: 'PFE - Smart Internship Mobile App & AI',
          fr: 'PFE - Application Mobile de Stage & IA'
        },
        medium: {
          en: 'Android Studio (Java) & Python AI',
          fr: 'Android Studio (Java) & IA Python'
        },
        summary: {
          en: 'Mobile internship platform equipped with a recommendation AI engine.',
          fr: 'Plateforme mobile de gestion des offres de stage avec moteur de suggestion IA.'
        },
        details: {
          en: 'End-to-end graduation project. Mobile user interface built with Android Studio (Java) connected to a local SQLite database, paired with a custom Python AI engine to intelligently suggest the best offers to students.',
          fr: 'Projet de fin d\'études complet. Interface mobile Android (Java) avec base SQLite et outil d\'IA en Python pour recommander intelligemment les meilleures offres.'
        },
        images: [
          {
            url: 'stage1.webp',
            caption: { en: 'Mobile internship platform equipped with a recommendation AI engine.', fr: 'Plateforme mobile de gestion des offres de stage avec moteur de suggestion IA.' }
          }
          
        ],
        architecture: {
          title: { en: 'SYSTEM ARCHITECTURE • MOBILE & AI ENGINE', fr: 'ARCHITECTURE SYSTÈME • MOBILE & MOTEUR IA' },
          nodes: [
            { title: 'ANDROID APP', sub: 'Java & SQLite' },
            { title: 'DATA BRIDGE', sub: 'JSON / REST' },
            { title: 'AI ENGINE', sub: 'Python Matching' }
          ]
        },
        tags: ['Java', 'Android Studio', 'Python', 'SQLite'],
        liveUrl: '#',
        githubUrl: 'https://github.com/abderrazzaq-jalil'
      }
    ];
