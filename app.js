import { auth, db, storage } from "./firebase-config.js";
import { 
  RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut 
} from "firebase/auth";
import { 
  doc, setDoc, getDoc, addDoc, collection, query, where, getDocs, updateDoc, deleteDoc 
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// ------------------------- AUTH -------------------------
let confirmationResult;

// Initialiser Recaptcha
function initRecaptcha() {
  window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", { size: "invisible" });
}

// Envoyer OTP
async function sendOTP() {
  const phoneNumber = document.getElementById("phone").value;
  initRecaptcha();

  try {
    confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
    alert("Code OTP envoyé !");
  } catch (error) {
    console.error(error);
    alert("Erreur OTP : " + error.message);
  }
}

// Vérifier OTP
async function verifyOTP() {
  const code = document.getElementById("otp").value;
  try {
    const result = await confirmationResult.confirm(code);
    const user = result.user;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        phone: user.phoneNumber,
        createdAt: new Date()
      });
    }

    alert("Connexion réussie !");
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Code OTP invalide");
  }
}

// Déconnexion
function logout() {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
}

// ------------------------- PRODUITS -------------------------

// Ajouter produit
async function addProduct() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const price = document.getElementById("price").value;
  const imageFile = document.getElementById("image").files[0];

  if (!auth.currentUser) {
    alert("Vous devez être connecté !");
    return;
  }

  let imageUrl = "https://via.placeholder.com/200"; // par défaut
  if (imageFile) {
    const imgRef = ref(storage, "products/" + Date.now() + "-" + imageFile.name);
    await uploadBytes(imgRef, imageFile);
    imageUrl = await getDownloadURL(imgRef);
  }

  await addDoc(collection(db, "products"), {
    userId: auth.currentUser.uid,
    title,
    description,
    price,
    imageUrl,
    phone: auth.currentUser.phoneNumber,
    createdAt: new Date()
  });

  alert("Produit ajouté !");
  loadMyProducts();
}

// Charger mes produits
async function loadMyProducts() {
  if (!auth.currentUser) return;

  const q = query(collection(db, "products"), where("userId", "==", auth.currentUser.uid));
  const querySnapshot = await getDocs(q);

  const container = document.getElementById("my-products");
  container.innerHTML = "";

  querySnapshot.forEach((docSnap) => {
    const product = docSnap.data();
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.imageUrl}" width="100" />
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <p><b>${product.price} MAD</b></p>
      <a href="https://wa.me/${product.phone}" target="_blank">Contacter</a><br>
      <button onclick="deleteProduct('${docSnap.id}')">🗑 Supprimer</button>
    `;
    container.appendChild(div);
  });
}

// Supprimer produit
async function deleteProduct(id) {
  await deleteDoc(doc(db, "products", id));
  alert("Produit supprimé !");
  loadMyProducts();
}

// ------------------------- EXPORT -------------------------
onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes("dashboard.html")) {
    loadMyProducts();
  }
});

export { sendOTP, verifyOTP, logout, addProduct, deleteProduct, loadMyProducts };
