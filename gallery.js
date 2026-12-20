const viewer = document.querySelector("dialog");
let images;
const [closeButton, previous, next] = viewer.querySelectorAll("button");
let current = 0;
function show(index) {
  current = (index + images.length) % images.length;
  const source = images[current];
  const preview = viewer.querySelector("img");
  preview.src = source.src;
  preview.alt = source.alt;
  viewer.querySelector("output").textContent = (current + 1) + " / " + images.length + " · " + source.alt;
}
document.querySelectorAll("[data-index]").forEach(button => {
  button.onclick = () => {
    const pack = button.closest("article") || document.getElementById(button.dataset.pack);
    images = pack.querySelectorAll(".shot img");
    viewer.setAttribute("aria-label", pack.querySelector("h2").textContent);
    show(Number(button.dataset.index));
    viewer.showModal();
  };
});
closeButton.onclick = () => viewer.close();
previous.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
viewer.onkeydown = event => {
  if (event.key === "ArrowLeft") previous.click();
  if (event.key === "ArrowRight") next.click();
};
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
