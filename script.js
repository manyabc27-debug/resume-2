console.log("Welcome to My Personal Website!");

// Light / dark theme toggle (remembers your choice)
(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme");

  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}

  if (!button) return;
  button.addEventListener("click", function () {
    var current = root.getAttribute("data-theme");
    var isDark = current === "dark" ||
      (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var next = isDark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();
