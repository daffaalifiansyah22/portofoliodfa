const sections = document.querySelectorAll("section");

// Kasih class kiri-kanan bergantian
sections.forEach((sec, i) => {
  if(i % 2 === 0){
    sec.classList.add("from-left");
  } else {
    sec.classList.add("from-right");
  }
});

// Saat discroll → tambahin class "show"
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    let secPosition = sec.getBoundingClientRect().top;
    if(secPosition < window.innerHeight - 80){
      sec.classList.add("show");
    }
  });
});

// Smooth Scroll Navbar
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: "smooth"
    });
  });
});
// Buka section saat navbar diklik
const menuLinks = document.querySelectorAll('.navbar a');
const allSections = document.querySelectorAll('section');

// Sembunyikan semua section saat load pertama (kecuali header)
allSections.forEach(sec => sec.classList.remove("active"));

menuLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    // Sembunyikan semua dulu
    allSections.forEach(sec => sec.classList.remove("active"));

    // Tampilkan section yang dipilih
    target.classList.add("active");

    // Scroll halus ke section
    target.scrollIntoView({ behavior: "smooth" });
  });
});
