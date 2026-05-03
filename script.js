function validateForm() {
  let name = document.getElementById("name").value;
  let startDate = new Date(document.getElementById("startDate").value);

  let nameError = document.getElementById("name-error");
  let dateError = document.getElementById("date-error");

  nameError.textContent = "";
  dateError.textContent = "";

  let nameRegex = /^[A-Z][a-zA-Z]{2,}$/;

  if (!nameRegex.test(name)) {
    nameError.textContent = "Name must start with capital letter and have minimum 3 characters";
    return false;
  }

  let today = new Date();

  if (startDate > today) {
    dateError.textContent = "Start date must not be a future date";
    return false;
  }

  let diffTime = today.getTime() - startDate.getTime();
  let diffDays = diffTime / (1000 * 60 * 60 * 24);

  if (diffDays > 30) {
    dateError.textContent = "Start date should be within 30 days of joining";
    return false;
  }

  alert("Form submitted successfully");
  return true;
}