# 🚀 Déploiement sur Vercel (Recommandé)

## 📋 Prérequis
- Compte GitHub avec le code
- Compte Vercel (gratuit)
- Projet Supabase configuré

## 🛠 Étape 1 : Préparation

### 1. Build de production
```bash
npm run build
```

### 2. Vérifier les variables d'environnement
Créez `.env.production` :
```env
VITE_SUPABASE_URL=https://lboxtpvglivfbfihmems.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon
```

## 🚀 Étape 2 : Déploiement Vercel

### 1. Connecter GitHub à Vercel
1. Allez sur [vercel.com](https://vercel.com)
2. "Sign in with GitHub"
3. Autorisez Vercel

### 2. Importer le projet
1. "Add New Project"
2. "Import Git Repository"
3. Sélectionnez votre repo LearnApp
4. "Deploy"

### 3. Configurer les variables d'environnement
Dans Vercel Dashboard → Settings → Environment Variables :
```
VITE_SUPABASE_URL=https://lboxtpvglivfbfihmems.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxib3h0cHZnbGl2ZmJmaWhtZW1zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTk5NTgsImV4cCI6MjA4Njg5NTk1OH0.aMx81Ws6WkfMxQcnfSXvyi6RbHbsHqJ_OCiNME6TPEk
```

### 4. Déploiement automatique
- Chaque `git push` = déploiement automatique
- URL : `https://votre-nom.vercel.app`

## ✅ Vérification post-déploiement

### 1. Test de l'application
- Inscription admin/étudiant
- Création de cours
- Quiz et progression

### 2. Monitoring
- Vercel Analytics
- Supabase Logs
- Performance Lighthouse

## 🎯 URL finale
Votre LMS sera disponible sur :
`https://learnapp-votre-nom.vercel.app`

## 🎉 Avantages Vercel
- ✅ Gratuit pour projets personnels
- ✅ Déploiement automatique
- ✅ HTTPS automatique
- ✅ CDN mondial
- ✅ Analytics intégré
- ✅ Custom domain possible
