class EmployeePayrollData {
  constructor(name, gender, department, salary, startDate, notes) {
    this.name = name;
    this.gender = gender;
    this.department = department;
    this.salary = salary;
    this.startDate = startDate;
    this.notes = notes;
  }

  set name(name) {
    let nameRegex = /^[A-Z][a-zA-Z]{2,}$/;

    if (nameRegex.test(name)) {
      this._name = name;
    } else {
      throw "Name must start with capital letter and have at least 3 characters";
    }
  }

  get name() {
    return this._name;
  }
}

function saveEmployeePayrollData() {
  try {
    let name = document.getElementById("name").value;

    let genderElement = document.querySelector("input[name='gender']:checked");
    let gender = genderElement ? genderElement.value : "";

    let departmentElements = document.querySelectorAll("input[name='department']:checked");
    let department = Array.from(departmentElements).map((dept) => dept.value);

    let salary = document.getElementById("salary").value;
    let startDate = document.getElementById("startDate").value;
    let notes = document.getElementById("notes").value;

    let employeePayrollData = new EmployeePayrollData(
      name,
      gender,
      department,
      salary,
      startDate,
      notes
    );

    console.log("UC8 - Employee Payroll Data Object:");
    console.log(employeePayrollData);

    alert("Employee Payroll Data Saved Successfully");
    return true;
  } catch (error) {
    alert(error);
    return false;
  }
}