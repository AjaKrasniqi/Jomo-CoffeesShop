const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Thank you for contacting Jomo Coffee Shop!");

  form.reset();

});
const img = document.getElementById("bannerImg");
  const photos = ["assets/image-4.jpg", "assets/image-3.png"];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % photos.length;
    img.src = photos[index];
  }, 3000); 

const cards = document.querySelectorAll(".menu-card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

let visits = localStorage.getItem("jomoVisits");

visits = visits ? Number(visits) + 1 : 1;

localStorage.setItem("jomoVisits", visits);

console.log(`Visitor count: ${visits}`);