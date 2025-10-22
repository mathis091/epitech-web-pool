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

const footerBox = document.querySelector("footer div");
const okLink = footerBox.querySelector("a");

function showDeleteBox() {
  const box = document.createElement("div");
  box.innerHTML = `<p>This site uses cookies. <button id="deleteCookie">Delete the cookie</button></p>`;
  box.style.background = "white";
  box.style.padding = "10px";
  box.style.marginTop = "10px";
  document.querySelector("footer").appendChild(box);

  box.querySelector("#deleteCookie").addEventListener("click", () => {
    deleteCookie("acceptsCookies");
    box.remove();
    footerBox.style.display = "block";
  });
}

if (getCookie("acceptsCookies") === "true") {
  footerBox.style.display = "none";
  showDeleteBox();
}

okLink.addEventListener("click", (e) => {
  e.preventDefault();
  setCookie("acceptsCookies", "true", 1);
  footerBox.style.display = "none";
  showDeleteBox();
});
