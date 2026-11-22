"use strict";

/* Unit Converter UI — two-way live conversion, swap, categories. */

var els = {};
["from-value", "to-value", "from-unit", "to-unit", "swap-btn",
 "formula-line", "quick-grid",
 "nav-toggle", "mobile-menu", "site-header", "toast", "year"
].forEach(function (id) { els[id] = document.getElementById(id); });

var state = { category: "length", from: "km", to: "m", lastEdited: "from" };

function unitLabel(categoryId, unitId) {
  var found = null;
  CATEGORIES[categoryId].units.forEach(function (u) { if (u.id === unitId) found = u; });
  return found ? found.label : unitId;
}

function fillUnitSelects() {
  [els["from-unit"], els["to-unit"]].forEach(function (select) {
    select.innerHTML = "";
    CATEGORIES[state.category].units.forEach(function (u) {
      var opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = u.label;
      select.appendChild(opt);
    });
  });
  els["from-unit"].value = state.from;
  els["to-unit"].value = state.to;
}

function renderQuick() {
  els["quick-grid"].innerHTML = "";
  QUICK[state.category].forEach(function (q) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-chip";
    var result = convert(q.value, q.from, q.to, state.category);
    btn.innerHTML = "";
    var label = document.createElement("span");
    label.textContent = q.label;
    var value = document.createElement("b");
    value.textContent = "= " + formatNumber(result) + " " + q.to;
    btn.appendChild(label);
    btn.appendChild(value);
    btn.addEventListener("click", function () {
      state.from = q.from;
      state.to = q.to;
      els["from-unit"].value = q.from;
      els["to-unit"].value = q.to;
      els["from-value"].value = q.value;
      state.lastEdited = "from";
      convertForward();
      showToast("Loaded: " + q.label);
    });
    els["quick-grid"].appendChild(btn);
  });
}

function convertForward() {
  var value = parseFloat(els["from-value"].value);
  if (isNaN(value)) {
    els["to-value"].value = "";
    els["formula-line"].innerHTML = "Type a number to convert.";
    return;
  }
  var result = convert(value, state.from, state.to, state.category);
  els["to-value"].value = formatNumber(result);
  updateFormula(value, result);
}

function convertBackward() {
  var value = parseFloat(els["to-value"].value);
  if (isNaN(value)) {
    els["from-value"].value = "";
    els["formula-line"].innerHTML = "Type a number to convert.";
    return;
  }
  var result = convert(value, state.to, state.from, state.category);
  els["from-value"].value = formatNumber(result);
  updateFormula(result, value);
}

function updateFormula(fromValue, toValue) {
  els["formula-line"].innerHTML =
    "<strong>" + formatNumber(fromValue) + " " + state.from + "</strong> = " +
    "<strong>" + formatNumber(toValue) + " " + state.to + "</strong>";
}

function setCategory(categoryId) {
  state.category = categoryId;
  state.from = DEFAULTS[categoryId].from;
  state.to = DEFAULTS[categoryId].to;
  document.querySelectorAll("[data-category]").forEach(function (btn) {
    var active = btn.getAttribute("data-category") === categoryId;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  fillUnitSelects();
  renderQuick();
  state.lastEdited = "from";
  convertForward();
}

/* ---- toast ---- */
var toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { els.toast.classList.remove("show"); }, 2400);
}

/* ---- wiring ---- */
els["from-value"].addEventListener("input", function () {
  state.lastEdited = "from";
  convertForward();
});
els["to-value"].addEventListener("input", function () {
  state.lastEdited = "to";
  convertBackward();
});
els["from-unit"].addEventListener("change", function () {
  state.from = els["from-unit"].value;
  if (state.lastEdited === "to") convertBackward(); else convertForward();
});
els["to-unit"].addEventListener("change", function () {
  state.to = els["to-unit"].value;
  if (state.lastEdited === "to") convertBackward(); else convertForward();
});
els["swap-btn"].addEventListener("click", function () {
  var tmp = state.from;
  state.from = state.to;
  state.to = tmp;
  els["from-unit"].value = state.from;
  els["to-unit"].value = state.to;
  var tmpVal = els["from-value"].value;
  els["from-value"].value = els["to-value"].value;
  els["to-value"].value = tmpVal;
  state.lastEdited = "from";
  convertForward();
  showToast("Units swapped ⇄");
});
document.querySelectorAll("[data-category]").forEach(function (btn) {
  btn.addEventListener("click", function () { setCategory(btn.getAttribute("data-category")); });
});

/* Header + nav */
window.addEventListener("scroll", function () {
  els["site-header"].classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });
els["nav-toggle"].addEventListener("click", function () {
  var open = els["mobile-menu"].classList.toggle("open");
  els["nav-toggle"].setAttribute("aria-expanded", String(open));
});
els["mobile-menu"].querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    els["mobile-menu"].classList.remove("open");
    els["nav-toggle"].setAttribute("aria-expanded", "false");
  });
});

/* Reveal on scroll */
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { revealObserver.observe(el); });

els.year.textContent = new Date().getFullYear();

/* Init */
fillUnitSelects();
renderQuick();
convertForward();
