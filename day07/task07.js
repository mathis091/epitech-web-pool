// --- Fonctions simples pour gérer les cookies ---
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, val] = c.split("=");
    console.log(key, val);
    if (key === name) return val;
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

// --- Sélection des éléments existants ---
const footerBox = document.querySelector("footer div");
const okLink = footerBox.querySelector("a");

// --- Fonction pour créer la 2e boîte avec le bouton ---
function showDeleteBox() {
  const box = document.createElement("div");
  box.innerHTML = `<p>This site uses cookies. <button id="deleteCookie">Delete the cookie</button></p>`;
  box.style.background = "white";
  box.style.padding = "10px";
  box.style.marginTop = "10px";
  document.querySelector("footer").appendChild(box);

  // Quand on clique sur le bouton, on supprime le cookie + la boîte
  box.querySelector("#deleteCookie").addEventListener("click", () => {
    deleteCookie("acceptsCookies");
    box.remove();
    footerBox.style.display = "block";
  });
}

// --- Logique principale ---
// Si le cookie existe déjà, cacher le message et montrer la 2e boîte
if (getCookie("acceptsCookies") === "true") {
  footerBox.style.display = "none";
  showDeleteBox();
}

// Quand on clique sur OK → créer le cookie et afficher la 2e boîte
okLink.addEventListener("click", (e) => {
  e.preventDefault();
  setCookie("acceptsCookies", "true", 1);
  footerBox.style.display = "none";
  showDeleteBox();
});
