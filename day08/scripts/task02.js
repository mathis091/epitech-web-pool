function afficherImageDepuisLocalStorage() {
  let base64 = localStorage.getItem("task01_img");
  const divv = document.querySelector('footer div');
  const img = document.createElement("img");


  img.src = base64;
  img.style.maxWidth = "100%";
  img.style.transition = "width 0.1s ease, height 0.3s ease";
  divv.appendChild(img);

  let largeurActuelle = img.clientWidth;
  let hauteurActuelle = img.clientHeight;
  const largeurOriginal = largeurActuelle;
  const hauteurOriginal = hauteurActuelle;
  let intervalId = null;

  divv.addEventListener("mouseenter", () => {
    if (intervalId) return; 
    intervalId = setInterval(() => {
      largeurActuelle = 0.95;
      hauteurActuelle= 0.95;
      img.style.width = largeurActuelle + "px";
      img.style.height = hauteurActuelle + "px";
    }, 1000);
  });

  divv.addEventListener("mouseleave", () => {
    clearInterval(intervalId);
    intervalId = null;
    largeurActuelle = largeurOriginal;
    hauteurActuelle = hauteurOriginal;
    img.style.width = largeurOriginal + "px";
    img.style.height = hauteurOriginal + "px";
  });

  img.addEventListener("click", () => {
    localStorage.removeItem("task01_img");
    img.remove();
  });
}

afficherImageDepuisLocalStorage();