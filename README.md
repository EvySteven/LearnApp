# LearnApp - Plateforme d'apprentissage LMS

Une application web complète de Learning Management System (LMS) construite avec React, TypeScript, Tailwind CSS et Supabase.

## 🚀 Stack Technique

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Backend**: Supabase (Auth + PostgreSQL + RLS)
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)

## 📋 Fonctionnalités

### 🎓 Pour les étudiants
- Inscription et connexion sécurisées
- Dashboard personnalisé avec progression
- Accès aux cours et leçons
- Intégration vidéo YouTube
- Quiz QCM interactifs
- Suivi des résultats et progression
- Interface responsive et moderne

### 👨‍💼 Pour les administrateurs
- Tableau de bord avec statistiques
- CRUD complet pour les cours
- Gestion des leçons et vidéos
- Création de quiz et questions
- Suivi des étudiants et résultats
- Interface d'administration intuitive

## 🛡️ Sécurité

- Authentification via Supabase Auth
- Row Level Security (RLS) sur toutes les tables
- Protection des routes par rôle
- Validation des données côté client et serveur

## 📁 Structure du projet

```
LearnApp/
├── src/
│   ├── components/
│   │   ├── auth/          # Login, Register
│   │   ├── student/       # Dashboard, Course, Quiz
│   │   ├── admin/         # Admin Dashboard
│   │   ├── layout/        # Layout principal
│   │   └── ui/           # Composants shadcn/ui
│   ├── hooks/             # Hooks personnalisés
│   ├── lib/              # Utilitaires et Supabase
│   ├── types/            # Types TypeScript
│   ├── App.tsx           # Composant principal
│   └── main.tsx          # Point d'entrée
├── public/               # Fichiers statiques
├── database.sql          # Schema de la base de données
├── package.json          # Dépendances
└── README.md            # Documentation
```

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn
- Un compte Supabase

### 1. Cloner le projet
```bash
git clone <repository-url>
cd LearnApp
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configurer Supabase
1. Créer un nouveau projet sur [Supabase](https://supabase.com)
2. Exécuter le script `database.sql` dans l'éditeur SQL de Supabase
3. Mettre à jour les configurations dans `src/lib/supabase.ts`:
   ```typescript
   const supabaseUrl = 'VOTRE_URL_SUPABASE'
   const supabaseAnonKey = 'VOTRE_CLE_ANON_SUPABASE'
   ```

### 4. Démarrer l'application
```bash
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## 🗄️ Base de données

Le fichier `database.sql` contient:
- La structure complète des tables
- Les politiques RLS pour la sécurité
- Les index pour optimiser les performances
- Les triggers pour les timestamps

### Tables principales
- `profiles`: Profils utilisateurs avec rôles
- `courses`: Cours disponibles
- `lessons`: Leçons avec vidéos YouTube
- `quizzes`: Quiz associés aux leçons
- `questions`: Questions des quiz
- `answers`: Réponses possibles
- `results`: Résultats des étudiants

## 🎯 Déploiement

### Vercel (Recommandé)
1. Connecter votre repository GitHub à Vercel
2. Configurer les variables d'environnement:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Déployer automatiquement

### Netlify
1. Build: `npm run build`
2. Output: `dist`
3. Configurer les variables d'environnement
4. Déployer

### GitHub Pages
1. Build: `npm run build`
2. Configurer `base` dans `vite.config.ts`
3. Déployer le dossier `dist`

## 📝 Utilisation

### Créer un compte administrateur
1. S'inscrire avec le rôle "admin"
2. Se connecter pour accéder au dashboard admin

### Créer un cours
1. Aller dans le dashboard admin
2. Cliquer sur "Nouveau cours"
3. Ajouter des leçons et quiz

### Pour les étudiants
1. S'inscrire avec le rôle "student"
2. Parcourir les cours disponibles
3. Regarder les vidéos et faire les quiz

## 🔧 Configuration

### Variables d'environnement
```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anon
```

### Personnalisation
- Modifier les couleurs dans `tailwind.config.js`
- Adapter les composants dans `src/components/ui`
- Étendre les types dans `src/types`

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature
3. Commiter les changements
4. Pousser vers la branche
5. Créer une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 🆘 Support

Pour toute question ou problème:
- Vérifier la documentation
- Consulter les issues GitHub
- Créer une nouvelle issue si nécessaire

---

**Développé avec ❤️ pour l'éducation**
