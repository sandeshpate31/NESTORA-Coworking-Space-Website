/* NESTORA — Vanilla JavaScript interactions (no framework required) */
(function () {
  "use strict";

  const bookingModal = document.getElementById("booking-modal");
  const subscriptionModal = document.getElementById("subscription-modal");

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const firstInput = modal.querySelector("input, select, button");
    if (firstInput) firstInput.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-booking]").forEach(function (button) {
    button.addEventListener("click", function () {
      const requestedSpace = button.getAttribute("data-open-booking");
      document.getElementById("booking-space").value = requestedSpace;
      document.getElementById("booking-success").classList.remove("visible");
      openModal(bookingModal);
    });
  });

  document
    .querySelectorAll("[data-open-subscription]")
    .forEach(function (button) {
      button.addEventListener("click", function () {
        const requestedPlan = button.getAttribute("data-open-subscription");
        document.getElementById("subscription-plan").value = requestedPlan;
        document
          .getElementById("subscription-success")
          .classList.remove("visible");
        openModal(subscriptionModal);
      });
    });

  document.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      closeModal(button.closest(".modal-backdrop"));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal(bookingModal);
      closeModal(subscriptionModal);
    }
  });

  /* booking form */
  document
    .getElementById("booking-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      document.getElementById("booking-success").classList.add("visible");
      event.currentTarget.reset();
    });
  /* Subcription form */

  document
    .getElementById("subscription-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      document.getElementById("subscription-success").classList.add("visible");
      event.currentTarget.reset();
    });

  // Smooth anchor navigation and active navigation indication.
  document
    .querySelectorAll('.main-nav a, .brand-lockup[href^="#"]')
    .forEach(function (link) {
      link.addEventListener("click", function () {
        const target = link.getAttribute("href");
        if (target && target.startsWith("#")) {
          document
            .querySelectorAll(".main-nav a")
            .forEach((a) => a.classList.remove("active"));
          if (link.matches(".main-nav a")) link.classList.add("active");
        }
      });
    });

  // Set booking date minimum to today (local browser date).
  const dateInput = document.getElementById("booking-date");
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 10);
    dateInput.min = localDate;
  }
})();
