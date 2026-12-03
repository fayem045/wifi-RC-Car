import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const app = initializeApp({
  apiKey: "AIzaSyA3Jbd31SIbezEtAlf86-xlTidji72ROiM",
  authDomain: "first-esp32-project-9c2da.firebaseapp.com",
  databaseURL:"https://first-esp32-project-9c2da-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "first-esp32-project-9c2da",
});
const auth = getAuth(app);
const db = getDatabase(app);
const cmdRef = ref(db, "car/command");

const statusEl = document.getElementById("statusMsg");
const emailEl = document.getElementById("email");
const passEl = document.getElementById("pass");
const loginEl = document.getElementById("login");
const padEl = document.getElementById("pad");

window.doLogin = async () => {
  statusEl.textContent = "Logging in...";
  try {
    await signInWithEmailAndPassword(auth, emailEl.value.trim(), passEl.value);
    statusEl.textContent = "Logged in";
    loginEl.style.display = "none";
    padEl.style.display = "grid";
  } catch (e) {
    statusEl.textContent = "Login failed: " + e.code;
    console.error(e);
  }
};

function send(c) { set(cmdRef, c); }

document.querySelectorAll("button[data-cmd]").forEach(b => {
  const c = b.dataset.cmd;
  b.addEventListener("pointerdown", e => { e.preventDefault(); send(c); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
    b.addEventListener(ev, () => { if (c !== "S") send("S"); }));
});