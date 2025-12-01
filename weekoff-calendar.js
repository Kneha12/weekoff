const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

const tbody = document.getElementById("calendarBody");

days.forEach((day, index) => {
  const tr = document.createElement("tr");

  
  const dropdown = `
    <select class="border rounded px-2 py-1">
      <option value="Full Day">Full Day</option>
      <option value="1st Half">1st Half</option>
      <option value="2nd Half">2nd Half</option>
    </select>
  `;

  tr.innerHTML = `
    <td class="p-3 border">${day}</td>
    <td class="p-3 border"><input type="checkbox" class="w-5 h-5 all-check" ${day === "Saturday" ? "checked" : ""}></td>
    <td class="p-3 border">${dropdown}</td>
    <td class="p-3 border">${dropdown}</td>
    <td class="p-3 border">${dropdown}</td>
    <td class="p-3 border">${dropdown}</td>
    <td class="p-3 border">${dropdown}</td>
  `;

  tbody.appendChild(tr);
});


document.getElementById("saveBtn").addEventListener("click", () => {
  let calendarData = [];

  const rows = tbody.querySelectorAll("tr");

  rows.forEach(row => {
    const day = row.children[0].innerText;
    const isChecked = row.children[1].querySelector("input").checked;

    const shifts = [...row.querySelectorAll("select")].map(sel => sel.value);

    calendarData.push({
      day,
      selected: isChecked,
      shifts
    });
  });

  localStorage.setItem("workCalendar", JSON.stringify(calendarData));

  alert("Saved! Redirecting...");
  window.location.href = "weekoff-summary.html";
});
