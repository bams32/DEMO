# AfrikLink — Marketplace MVP (Firebase + WhatsApp)

Ce dossier contient un MVP fonctionnel (frontend only) pour AfrikLink :
- Auth vendeur par **téléphone + OTP** (Firebase Auth)
- **Firestore** pour `users` et `products`
- **Storage** (optionnel) pour images de produits
- **WhatsApp** pour le contact direct

## Démarrage

1. Crée un projet sur [Firebase Console], active:
   - Authentication -> Sign-in method -> **Phone**
   - Firestore Database -> **Start in production/test mode**
   - Storage (facultatif) -> **Enable**
2. Récupère la config Firebase (clé API, etc.) et colle-la dans `firebase-config.js`.
3. Ouvre `index.html` avec un serveur local (ex: VS Code Live Server) ou déploie sur Netlify/Vercel.
4. Sur `login.html`, entre un numéro de tel **au format international** (ex: `+212600000000`), résous le reCAPTCHA, puis saisis le code OTP.
5. Après connexion, tu es redirigé vers `dashboard.html` pour gérer tes produits.

## Collections Firestore

### users
```json
{
  "uid": "auto",
  "phone": "+212600000000",
  "name": "Nom boutique",
  "whatsapp": "+212600000000",
  "createdAt": "serverTimestamp",
  "role": "vendor"
}
```

### products
```json
{
  "title": "Lèvre Rose",
  "description": "Crème naturelle pour éclaircir les lèvres",
  "price": 120,
  "currency": "MAD",
  "imageUrl": "https://via.placeholder.com/600x400.png?text=Produit",
  "vendorId": "uid",
  "whatsapp": "+212600000000",
  "published": true,
  "createdAt": "serverTimestamp"
}
```

## Notes
- Le reCAPTCHA est requis par Firebase Phone Auth.
- En local, utilise un serveur (pas `file://`) pour éviter certains blocages CORS/ESM.
- `seed.js` propose un script simple pour peupler la base avec des exemples.
