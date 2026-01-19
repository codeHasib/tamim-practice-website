const button = document.querySelector("button");
const p = document.querySelector("p");
const span = document.querySelector("span");

button.addEventListener("click", ()=> {
    const img = document.createElement("img");
    img.src = "tamim.jpg";
    span.append(img);
    const a = document.createElement("a");
    a.textContent = "Tamim FB";
    a.href = "https://www.facebook.com/mohammad.tamim.0710";
    span.append(a);
    p.textContent = "In a relationship";
});