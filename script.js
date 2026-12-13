
// RANGMANCH - JavaScript

document.addEventListener("DOMContentLoaded", function () {

  console.log("Welcome to RANGMANCH!");

  // Add interaction to our call-to-action buttons
  const buttons = document.querySelectorAll(".cta");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      alert("Welcome to RANGMANCH – The Wedding, Reimagined!");
    });
  });

});
