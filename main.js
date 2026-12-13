"use strict";

// the menu button (three lines) on small screens
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  if (mainNav.getAttribute("class") === "main-nav") {
    mainNav.setAttribute("class", "main-nav open");
    menuButton.innerHTML = "&#10005;";
  } else {
    mainNav.setAttribute("class", "main-nav");
    menuButton.innerHTML = "&#9776;";
  }
});

// contact form: show the "sent" message
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.style.display = "block";
    contactForm.reset();
  });

  // hide the message when the visitor starts writing again
  contactForm.addEventListener("input", function () {
    formMessage.style.display = "none";
  });
}
