const dayInput = document.getElementById("dayInput");
const monthInput = document.getElementById("monthInput");
const yearInput = document.getElementById("yearInput");

const yearRes = document.getElementById("yearRes");
const monthRes = document.getElementById("monthRes");
const dayRes = document.getElementById("dayRes");

function check() {
  const dayVal = dayInput.value;
  const monthVal = monthInput.value;
  const yearVal = yearInput.value;

  if (dayVal === "" || monthVal === "" || yearVal === "") {
    dayRes.innerHTML = "--";
    monthRes.innerHTML = "--";
    yearRes.innerHTML = "--";
    return;
  }

  const dayNum = parseInt(dayVal);
  const monthNum = parseInt(monthVal);
  const yearNum = parseInt(yearVal);

  const birthDate = new Date(yearNum, monthNum - 1, dayNum);
  const today = new Date();

  if (
    birthDate.getFullYear() !== yearNum ||
    birthDate.getMonth() !== monthNum - 1 ||
    birthDate.getDate() !== dayNum ||
    birthDate > today
  ) {
    dayRes.innerHTML = "--";
    monthRes.innerHTML = "--";
    yearRes.innerHTML = "--";
    return;
  }

  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();

  let totalYears = todayYear - yearNum;
  let totalMonths = todayMonth - monthNum;
  let totalDays = todayDay - dayNum;

  if (totalDays < 0) {
    totalMonths -= 1;
    const daysInLastMonth = new Date(todayYear, todayMonth - 1, 0).getDate();
    totalDays += daysInLastMonth;
  }

  if (totalMonths < 0) {
    totalYears -= 1;
    totalMonths += 12;
  }

  yearRes.innerHTML = totalYears;
  monthRes.innerHTML = totalMonths;
  dayRes.innerHTML = totalDays;
}

dayInput.addEventListener("blur", check);
monthInput.addEventListener("blur", check);
yearInput.addEventListener("blur", check);

