# 🎓 LearnApp - Plateforme LMS Professionnelle

Une application complète de Learning Management System (LMS) moderne avec React, TypeScript, Tailwind CSS et Supabase.

## ✨ Fonctionnalités

### 👨‍💻 Pour les administrateurs
- **Dashboard complet** avec statistiques en temps réel
- **Gestion des cours** : Création, modification, suppression
- **Gestion des leçons** : Intégration vidéo YouTube, contenu textuel
- **Gestion des quiz** : QCM interactifs avec auto-correction
- **Gestion des étudiants** : Tableau de bord, progression, résultats
- **Sécurité avancée** : Row Level Security (RLS)

### 👨‍🎓 Pour les étudiants
- **Dashboard personnel** : Progression, cours disponibles
- **Accès aux cours** : Leçons structurées, vidéos intégrées
- **Quiz interactifs** : Auto-évaluation, feedback immédiat
- **Suivi de progression** : Statistiques détaillées, historique
- **Interface responsive** : Accessible mobile et desktop

## 🛠 Stack Technique

- **Frontend** : React 18 + TypeScript + Vite
- **Styling** : Tailwind CSS + shadcn/ui
- **Backend** : Supabase (PostgreSQL + Auth + RLS)
- **Routing** : React Router v6
- **State** : React Query (TanStack Query)
- **Icons** : Lucide React
- **Build** : Vite (optimisé pour production)

## 🚀 Installation Rapide

### 1. Cloner et installer
```bash
git clone <repository-url>
cd LearnApp
npm install
```

### 2. Configurer Supabase
```bash
# Copier les variables d'environnement
cp .env.example .env

# Configurer avec vos clés Supabase
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon
```

### 3. Configurer la base de données
```bash
# Exécuter le script SQL dans Supabase
# Copier le contenu de PRODUCTION_READY.sql
# Coller dans Supabase SQL Editor
# Exécuter
```

### 4. Démarrer
```bash
npm run dev
```

Application disponible sur : http://localhost:5173

## 📱 Utilisation

### Premiers pas
1. **Créer un compte admin** : `http://localhost:5173/register`
2. **Se connecter** avec le rôle admin
3. **Créer un premier cours** : Dashboard admin → "Nouveau cours"
4. **Ajouter des leçons** : Avec vidéos YouTube
5. **Créer des quiz** : Questions à choix multiples
6. **Tester côté étudiant** : Inscription, accès aux cours, quiz

### Fonctionnalités avancées
- **Upload vidéo** : Intégration YouTube automatique
- **Auto-correction** : Calcul instantané des scores
- **Progression** : Suivi détaillé par étudiant
- **Sécurité** : RLS sur toutes les tables
- **Responsive** : Design mobile-first

## 🔒 Sécurité

- **Authentification Supabase** : JWT sécurisé
- **Row Level Security** : Politiques granulaires par rôle
- **Validation des données** : Côté client et serveur
- **Protection CSRF** : Tokens anti-CSRF
- **HTTPS obligatoire** : Communication chiffrée

## 🌐 Déploiement

### Production
```bash
# Build optimisé
npm run build

# Déploiement
npm run deploy
```

### Plateformes supportées
- **Vercel** (recommandé) : Déploiement automatique
- **Netlify** : Static site avec CI/CD
- **GitHub Pages** : Hosting gratuit
- **AWS S3** : Infrastructure cloud

Voir [DEPLOYMENT.md](./DEPLOYMENT.md) pour les instructions détaillées.

## 📊 Architecture

```
LearnApp/
├── src/
│   ├── components/
│   │   ├── auth/          # Login, Register
│   │   ├── admin/          # Dashboard, CRUD admin
│   │   ├── student/        # Dashboard, cours, quiz
│   │   ├── layout/         # Navigation, sidebar
│   │   └── ui/            # Composants shadcn/ui
│   ├── hooks/             # useAuth, utilitaires
│   ├── lib/              # Supabase client, utils
│   ├── types/            # TypeScript interfaces
│   └── App.tsx           # Routing principal
├── public/                # Fichiers statiques
├── database.sql           # Schema complet
└── PRODUCTION_READY.sql   # Configuration production
```

## ⚡ Performance

- **Lazy loading** : Composants chargés à la demande
- **Code splitting** : Bundles optimisés par route
- **Cache React Query** : Mise en cache intelligente
- **Build optimisé** : Minification, tree-shaking
- **CDN Supabase** : Distribution globale

## 🧪 Tests

### Tests manuels
1. **Authentification** : Login/inscription/logout
2. **CRUD admin** : Création/édition/suppression
3. **Quiz étudiant** : Questions/réponses/scores
4. **Responsive** : Mobile, tablette, desktop
5. **Sécurité** : RLS, permissions, accès

### Tests automatisés
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

## 🤝 Contribution

### Guidelines
- **Code clean** : TypeScript strict, commentaires clairs
- **Composants réutilisables** : Architecture modulaire
- **Sécurité d'abord** : Validation, RLS, sanitization
- **Performance** : Optimisation, lazy loading, cache

### Workflow
1. Forker le projet
2. Créer une branche feature
3. Développer avec tests
4. Pull request avec description
5. Review et merge

## 📞 Support

### Documentation
- [DEPLOYMENT.md](./DEPLOYMENT.md) : Guide de déploiement
- [PRODUCTION_READY.sql](./PRODUCTION_READY.sql) : Configuration BDD
- [README.md](./README.md) : Documentation complète

### Issues
- **Bugs** : Créer une issue avec reproduction steps
- **Features** : Demander avec user stories
- **Security** : Reporter les vulnérabilités privément

## 📄 Licence

MIT License - Libre pour usage commercial et personnel

---

**🎓 LearnApp - LMS moderne pour l'éducation numérique**

*Développé avec ❤️ pour rendre l'apprentissage accessible*
