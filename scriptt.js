
const months = [
  "Yanvar", "Fevral", "Mart", "Aprel",
  "May", "İyun", "İyul", "Avqust",
  "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
];

const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth();

function getDays(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function format(number) {
  return Math.round(number).toLocaleString("en-US");
}

function fillMonths(id) {
  const select = document.getElementById(id);

  months.forEach((name, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = name;
    select.appendChild(option);
  });

  select.value = currentMonth;
}

function fillYears(id) {
  const select = document.getElementById(id);

  for (let year = currentYear - 5; year <= currentYear + 10; year++) {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    select.appendChild(option);
  }

  select.value = currentYear;
}

// INITIALIZE SELECTS

fillMonths("dailyMonth");
fillMonths("monthlyMonth");
fillYears("dailyYear");
fillYears("monthlyYear");

// DAILY CALCULATOR

function calculateDaily() {
  const kills = Math.max(
    0,
    Number(document.getElementById("dailyKills").value) || 0
  );

  const month = Number(
    document.getElementById("dailyMonth").value
  );

  const year = Number(
    document.getElementById("dailyYear").value
  );

  const days = getDays(year, month);

  const result = kills * days;

  document.getElementById("dailyResult").textContent =
    format(result);

  document.getElementById("dailyDays").textContent =
    days + " GÜN";

  document.getElementById("dailyFormula").textContent =
    format(kills) + " × " + days;
}

// MONTHLY CALCULATOR

function calculateMonthly() {
  const kills = Math.max(
    0,
    Number(document.getElementById("monthlyKills").value) || 0
  );

  const month = Number(
    document.getElementById("monthlyMonth").value
  );

  const year = Number(
    document.getElementById("monthlyYear").value
  );

  const days = getDays(year, month);

  const monthlyTotal = kills * days;

  const yearlyTotal = kills * (
    (year % 4 === 0 && year % 100 !== 0) ||
    year % 400 === 0 ? 366 : 365
  );

  document.getElementById("monthlyResult").textContent =
    format(monthlyTotal);

  document.getElementById("monthlyDays").textContent =
    days + " GÜN";

  document.getElementById("monthlyFormula").textContent =
    format(kills) + " × " + days;

  document.getElementById("yearlyResult").textContent =
    format(yearlyTotal);
}

// KILL GOAL

function calculateGoal() {
  const target = Math.max(
    0,
    Number(document.getElementById("goalKills").value) || 0
  );

  const current = Math.max(
    0,
    Number(document.getElementById("currentKills").value) || 0
  );

  const remaining = Math.max(0, target - current);

  const percentage = target > 0
    ? Math.min(100, (current / target) * 100)
    : 0;

  document.getElementById("remainingKills").textContent =
    format(remaining);

  document.getElementById("goalPercent").textContent =
    percentage.toFixed(1) + "%";

  document.getElementById("progressBar").style.width =
    percentage + "%";
}

// EVENT LISTENERS

[
  "dailyKills",
  "dailyMonth",
  "dailyYear"
].forEach(id => {
  document.getElementById(id).addEventListener(
    "input",
    calculateDaily
  );
});

[
  "monthlyKills",
  "monthlyMonth",
  "monthlyYear"
].forEach(id => {
  document.getElementById(id).addEventListener(
    "input",
    calculateMonthly
  );
});

[
  "goalKills",
  "currentKills"
].forEach(id => {
  document.getElementById(id).addEventListener(
    "input",
    calculateGoal
  );
});

// NAVIGATION ACTIVE STATE

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// INITIAL CALCULATIONS

calculateDaily();
calculateMonthly();
calculateGoal();
