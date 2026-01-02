// DELIVERY TIME CALCULATOR
function calculateTime() {
  let area = document.getElementById("location").value.toLowerCase();
  let result = document.getElementById("result");

  if (area === "") {
    result.innerHTML = "Please enter an area!";
    return;
  }

  let baseTime = 30;
  let extra = Math.floor(Math.random() * 15);

  let total = baseTime + extra;

  result.innerHTML = `Estimated Delivery Time: <strong>${total} minutes</strong>`;
}

// THEME CHANGE
const btn = document.getElementById("themeToggle");
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "Change Theme";
    localStorage.setItem("theme", "dark");
  } else {
    btn.textContent = "Change Theme";
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "Change Theme";
}
