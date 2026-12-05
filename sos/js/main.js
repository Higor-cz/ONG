
const btnTopo = document.getElementById("btn-topo");


window.addEventListener("scroll", function () {
  btnTopo.classList.toggle("visivel", window.scrollY > 300);
});

btnTopo.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
