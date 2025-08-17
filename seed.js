// Script simple pour peupler Firestore de démos
import { db, collection, addDoc, serverTimestamp } from './firebase-config.js';

async function seed() {
  const demo = [
    {
      title: 'Lèvre Rose — Sérum',
      description: 'Sérum doux pour hydrater et éclaircir les lèvres foncées. Convient aux fumeurs.',
      price: 129, currency: 'MAD',
      imageUrl: 'https://via.placeholder.com/600x400.png?text=Levre+Rose',
      vendorId: 'demo-vendor-1',
      whatsapp: '+212600000001', published: true, createdAt: serverTimestamp()
    },
    {
      title: 'Sac en cuir artisanal',
      description: 'Cuir véritable, fait main. Parfait pour usage quotidien.',
      price: 349, currency: 'MAD',
      imageUrl: 'https://via.placeholder.com/600x400.png?text=Sac+Cuir',
      vendorId: 'demo-vendor-2',
      whatsapp: '+212600000002', published: true, createdAt: serverTimestamp()
    },
    {
      title: 'Bracelet perles',
      description: 'Perles africaines, style unique.',
      price: 79, currency: 'MAD',
      imageUrl: 'https://via.placeholder.com/600x400.png?text=Bracelet',
      vendorId: 'demo-vendor-3',
      whatsapp: '+212600000003', published: true, createdAt: serverTimestamp()
    }
  ];
  for (const p of demo) await addDoc(collection(db,'products'), p);
  alert('Seed terminé ✅');
}

seed().catch(console.error);
