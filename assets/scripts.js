document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let pickup = document.getElementById("pickup").value;
  let delivery = document.getElementById("delivery").value;
  let service = document.getElementById("service").value;
  let instructions = document.getElementById("instructions").value;

  let message =
    `🧺 ZULIA PARLOUR BOOKING %0A%0A` +
    `Name: ${name}%0A` +
    `Phone: ${phone}%0A` +
    `Pickup Location: ${pickup}%0A` +
    `Delivery Location: ${delivery}%0A` +
    `Service: ${service}%0A` +
    `Instructions: ${instructions}`;

  let whatsappNumber = "254708755759"; // replace with your WhatsApp number

  let url = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(url, "_blank");
    // show success popup
  showPopup("Booking sent ✔");
});
function showPopup(message) {
  let popup = document.getElementById("popup");
  popup.textContent = message;
  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");
  }, 2500);
}
