function calculateAge() {
  const dob = document.getElementById("dob").value;
  if (!dob) {
    document.getElementById("result").textContent = "Please select your date of birth.";
    return;
  }

  const birthDate = moment(dob);
  const today = moment();

  const years = today.diff(birthDate, "years");
  birthDate.add(years, "years");

  const months = today.diff(birthDate, "months");
  birthDate.add(months, "months");

  const days = today.diff(birthDate, "days");

  document.getElementById("result").textContent =
    `You are ${years} years, ${months} months, and ${days} days old.`;
}
