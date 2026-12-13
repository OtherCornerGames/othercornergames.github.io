// Keep the footer copyright year current without a redeploy.
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
