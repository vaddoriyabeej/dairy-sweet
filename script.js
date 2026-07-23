/* ================= MOBILE MENU ================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});


/* Close mobile menu after clicking a link */

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});


/* ================= AD ROTATOR ================= */

const adSlides = document.querySelectorAll(".ad-slide");
const adDotsContainer = document.getElementById("adDots");

let currentAd = 0;


/* Create dots */

adSlides.forEach((slide, index) => {

  const dot = document.createElement("span");

  dot.classList.add("ad-dot");

  if (index === 0) {
    dot.classList.add("active");
  }

  dot.addEventListener("click", () => {
    showAd(index);
  });

  adDotsContainer.appendChild(dot);

});


const adDots = document.querySelectorAll(".ad-dot");


function showAd(index) {

  adSlides.forEach(slide => {
    slide.classList.remove("active");
  });

  adDots.forEach(dot => {
    dot.classList.remove("active");
  });

  adSlides[index].classList.add("active");
  adDots[index].classList.add("active");

  currentAd = index;

}


/* Automatically change advertisement every 5 seconds */

setInterval(() => {

  currentAd++;

  if (currentAd >= adSlides.length) {
    currentAd = 0;
  }

  showAd(currentAd);

}, 5000);


/* ================= ORDER ROUTING ================= */


/*
  ZOMATO LINK
  Customer below 10 Litres will be sent to Zomato.
*/

const ZOMATO_URL =
  "https://www.zomato.com/surat/dairy-sweet-ice-cream-nana-varachha/order";


/*
  WHATSAPP NUMBER
  Customer ordering 10 Litres or more will be sent to WhatsApp.
*/

const WHATSAPP_NUMBER =
  "919924598985";


const quantityInput =
  document.getElementById("quantity");

const orderButton =
  document.getElementById("orderButton");

const orderMessage =
  document.getElementById("orderMessage");


orderButton.addEventListener("click", () => {

  const quantity =
    parseFloat(quantityInput.value);


  /* Check quantity */

  if (!quantity || quantity <= 0) {

    orderMessage.textContent =
      "Please enter a valid quantity in litres.";

    return;

  }


  /* =================
     10 LITRES OR MORE
     → WHATSAPP
     ================= */

  if (quantity >= 10) {

    const message =
      `Hello Dairy Sweet Icecream! 🍦

I want to place a bulk order.

Quantity: ${quantity} Litres

Please share the available flavours, price and delivery details.`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    orderMessage.textContent =
      "Redirecting you to WhatsApp for your bulk order...";


    window.open(
      whatsappURL,
      "_blank"
    );

  }


  /* =================
     BELOW 10 LITRES
     → ZOMATO
     ================= */

  else {

    orderMessage.textContent =
      "Redirecting you to Zomato...";

    window.open(
      ZOMATO_URL,
      "_blank"
    );

  }

});


/* ================= CURRENT YEAR ================= */

document.getElementById("year").textContent =
  new Date().getFullYear();