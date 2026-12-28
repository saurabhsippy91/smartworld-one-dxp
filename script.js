const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("leadForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const configuration = document.getElementById("configuration").value;
  const interest = document.getElementById("interest").value;
  if (!name || !phone || !configuration) return;
  const message = `Hello, I am interested in Smartworld One DXP.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AConfiguration: ${encodeURIComponent(configuration)}%0AEnquiry: ${encodeURIComponent(interest)}%0APlease contact me with more details.`;
  document.getElementById("formStatus").textContent = "Opening WhatsApp with your enquiry...";
  window.open(`https://wa.me/919582141145?text=${message}`, "_blank", "noopener");
});
