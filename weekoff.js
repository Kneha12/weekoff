const check = document.getElementById("halfDayCheckbox");
const dropdown = document.getElementById("halfDayDropdown");
const nextBtn = document.getElementById("submitBtn");


check.addEventListener("change", () => {
  dropdown.classList.toggle("hidden", !check.checked);
});


nextBtn.addEventListener("click", () => {
  window.location.href = "weekoff-calendar.html";
});
