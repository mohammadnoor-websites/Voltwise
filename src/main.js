(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var year = document.querySelector(".footer-bottom span");
  if (year) year.textContent = "© " + new Date().getFullYear() + " Voltwise Electrical";

  /* ---------- Mobile navigation ---------- */
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-navigation");
  if (menuButton && nav) {
    var icon = menuButton.querySelector("svg");
    var MENU_ICON = '<path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path>';
    var CLOSE_ICON = '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>';

    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      if (icon) {
        icon.innerHTML = open ? CLOSE_ICON : MENU_ICON;
        icon.setAttribute("class", "lucide " + (open ? "lucide-x" : "lucide-menu"));
      }
    };

    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
  }

  /* ---------- Home: quick home check (decoder tabs) ---------- */
  var tabs = document.querySelectorAll(".decoder-tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (other) {
        var selected = other === tab;
        other.classList.toggle("selected", selected);
        other.setAttribute("aria-selected", String(selected));
        var panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    });
  });

  /* ---------- Advice: accordions ---------- */
  function accordion(itemSelector, buttonSelector, panelFor, single) {
    var items = document.querySelectorAll(itemSelector);
    items.forEach(function (item) {
      var button = item.querySelector(buttonSelector);
      var panel = panelFor(item);
      if (!button || !panel) return;
      button.addEventListener("click", function () {
        var open = button.getAttribute("aria-expanded") !== "true";
        // Only one item is open at a time.
        items.forEach(function (other) {
          var otherButton = other.querySelector(buttonSelector);
          var otherPanel = panelFor(other);
          var isThis = other === item;
          var show = isThis && open;
          other.classList.toggle("is-open", show);
          if (otherButton) otherButton.setAttribute("aria-expanded", String(show));
          if (otherPanel) otherPanel.hidden = !show;
        });
      });
    });
  }

  accordion(".guide-item", ".guide-trigger", function (item) {
    return item.querySelector(".guide-content");
  });
  accordion(".faq-item", "button", function (item) {
    return item.querySelector(".faq-answer");
  });

  /* ---------- Contact: booking form ---------- */
  var form = document.getElementById("booking-form");
  if (form) {
    var success = document.getElementById("booking-success");
    var successName = document.getElementById("booking-name");
    var again = document.getElementById("booking-again");
    var submitted = false;

    var rules = {
      name: function (v) {
        return v.trim().length < 2 ? "Please enter at least 2 characters." : "";
      },
      phone: function (v) {
        v = v.trim();
        if (v.length < 7) return "Please enter a phone number we can use.";
        if (v.length > 24) return "Please check the phone number.";
        return "";
      },
      jobType: function (v) {
        return v ? "" : "Choose the type of job.";
      },
      suburb: function (v) {
        return v ? "" : "Choose your area.";
      },
      message: function (v) {
        v = v.trim();
        if (v.length < 10) return "Add a few details about what you need.";
        if (v.length > 600) return "Please keep your message under 600 characters.";
        return "";
      }
    };

    var showError = function (control, message) {
      var field = control.closest(".form-field");
      var id = control.id + "-message";
      var existing = document.getElementById(id);
      if (message) {
        if (!existing) {
          existing = document.createElement("p");
          existing.id = id;
          existing.className = "text-[0.8rem] font-medium text-destructive";
          field.appendChild(existing);
        }
        existing.textContent = message;
        control.setAttribute("aria-invalid", "true");
        control.setAttribute("aria-describedby", id);
      } else {
        if (existing) existing.remove();
        control.setAttribute("aria-invalid", "false");
        control.removeAttribute("aria-describedby");
      }
    };

    var validate = function (control) {
      var message = rules[control.name](control.value);
      showError(control, message);
      return !message;
    };

    var controls = Array.prototype.slice.call(form.querySelectorAll("[name]"));
    controls.forEach(function (control) {
      var revalidate = function () {
        if (submitted) validate(control);
      };
      control.addEventListener("input", revalidate);
      control.addEventListener("change", revalidate);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitted = true;
      var firstInvalid = null;
      controls.forEach(function (control) {
        if (!validate(control) && !firstInvalid) firstInvalid = control;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      successName.textContent = form.querySelector('[name="name"]').value.trim();
      form.reset();
      submitted = false;
      form.hidden = true;
      success.hidden = false;
    });

    again.addEventListener("click", function () {
      success.hidden = true;
      form.hidden = false;
    });
  }

  /* ---------- Smooth scroll to #hash on page load ---------- */
  var hash = window.location.hash.slice(1);
  if (hash) {
    window.requestAnimationFrame(function () {
      var target = document.getElementById(hash);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
})();
