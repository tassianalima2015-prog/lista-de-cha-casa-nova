// script.js (arquivo em módulo)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getFirestore, collection, doc, setDoc, onSnapshot, runTransaction, getDoc } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

// --- SUA CONFIGURAÇÃO DO FIREBASE ---
const firebaseConfig = {
  apiKey: "AIzaSyB9gTaojRXu7J7g7yI7Hw_9lb3yDMr1ydg",
  authDomain: "cha-de-casa-nova-9034c.firebaseapp.com",
  projectId: "cha-de-casa-nova-9034c",
  storageBucket: "cha-de-casa-nova-9034c.firebasestorage.app",
  messagingSenderId: "396610857130",
  appId: "1:396610857130:web:14590d41081486e57048d3",
  measurementId: "G-Y8GJQB19PR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const presentesColl = collection(db, "presentes");

const defaultItems = [
  { id: "pratos", name: "Conjunto de pratos", buyer: "", bought: false },
  { id: "copos", name: "Jogo de copos", buyer: "", bought: false },
  { id: "frigideira", name: "Frigideira antiaderente", buyer: "", bought: false },
  { id: "toalhas", name: "Toalhas de banho", buyer: "", bought: false },
  { id: "panos", name: "Panos de prato", buyer: "", bought: false }
];

const listaEl = document.getElementById("lista-presentes");
const statusEl = document.getElementById("status");

// Inicializa itens padrão se coleção vazia
async function ensureDefaultItems(){
  const anyDoc = await getDoc(doc(db, "presentes", defaultItems[0].id));
  if(!anyDoc.exists()){
    for(const it of defaultItems){
      await setDoc(doc(presentesColl, it.id), it);
    }
  }
}

// Renderiza um item
function renderItem(item){
  const li = document.createElement("li");
  li.dataset.id = item.id;
  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.alignItems = "center";
  li.style.padding = "8px";
  li.style.marginBottom = "5px";
  li.style.borderRadius = "5px";
  li.style.backgroundColor = item.bought ? "#d4edda" : "#fff3cd"; // verde se comprado, amarelo se disponível

  const info = document.createElement("div");
  info.className = "present-info";

  const name = document.createElement("div");
  name.className = "present-item-name";
  name.textContent = item.name;

  const meta = document.createElement("div");
  meta.className = "present-item-meta";
  meta.textContent = item.
