# 🚀 Guide de Déploiement - LearnApp LMS

## 📋 Prérequis

- Node.js 18+
- Compte Supabase configuré
- Hébergement web (Vercel, Netlify, etc.)

## 🔧 Configuration Production

### 1. Base de données Supabase
```bash
# Exécuter le script de production
# Copier tout le contenu de PRODUCTION_READY.sql
# Coller dans Supabase SQL Editor
# Exécuter le script
```

### 2. Variables d'environnement
```bash
# Copier .env.example vers .env
cp .env.example .env

# Modifier avec vos vraies clés
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon
```

### 3. Build de production
```bash
# Installer les dépendances
npm install

# Vérifier le code
npm run type-check
npm run lint

# Build pour production
npm run build
```

## 🌐 Déploiement

### Option 1 : Vercel (Recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel --prod
```

Variables d'environnement Vercel :
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Option 2 : Netlify
```bash
# Build
npm run build

# Déployer le dossier dist
netlify deploy --prod --dir=dist
```

### Option 3 : GitHub Pages
```bash
# Build
npm run build

# Configurer vite.config.ts
base: '/nom-du-repo/'
```

## ✅ Vérification Post-Déploiement

1. **Tester l'inscription** admin/étudiant
2. **Tester la création** de cours/leçons/quiz
3. **Tester les quiz** et résultats
4. **Vérifier la responsive** mobile

## 🔧 Maintenance

### Mises à jour
```bash
# Pull des changements
git pull origin main

# Installation des nouvelles dépendances
npm install

# Build et déploiement
npm run build
npm run deploy
```

### Sauvegardes
- Exporter régulièrement la base Supabase
- Versionner le code avec Git
- Surveiller les logs d'erreurs

## 🆘 Support

En cas de problème :
1. Vérifier les variables d'environnement
2. Vérifier les politiques RLS
3. Consulter les logs du navigateur
4. Tester en local avant déploiement

---

**Votre LMS est maintenant prêt pour la production !** 🎉
