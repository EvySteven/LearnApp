-- VÉRIFIER LES CONFLITS DE PROFILS

-- 1. Vérifier si l'email admin existe déjà dans profiles
SELECT 
  'Email admin dans profiles' as info,
  COUNT(*) as count
FROM profiles 
WHERE id IN (
  SELECT id FROM auth.users WHERE email = 'somdaevysteven@gmail.com'
);

-- 2. Vérifier tous les emails des utilisateurs
SELECT 
  auth_users.email,
  auth_users.created_at,
  profiles.role,
  profiles.full_name
FROM auth.users auth_users
LEFT JOIN profiles ON auth_users.id = profiles.id
ORDER BY auth_users.created_at DESC;

-- 3. Vérifier les doublons possibles
SELECT 
  email,
  COUNT(*) as count
FROM auth.users
GROUP BY email
HAVING COUNT(*) > 1;
