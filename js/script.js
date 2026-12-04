// Get Appointment Form
const appointmentForm = document.getElementById("appointmentForm");

// Get Form Message
const formMessage = document.getElementById("formMessage");

// Get Input Fields
const patientName = document.getElementById("patientName");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const department = document.getElementById("department");
const date = document.getElementById("date");
const time = document.getElementById("time");

// Get Today's Date
const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const minDate = `${year}-${month}-${day}`;

// Set Minimum Appointment Date
date.min = minDate;


// Handle Form Submission
appointmentForm.addEventListener("submit", function(event) {

    // Prevent Page Reload
    event.preventDefault();

    // Get User Data
    const nameValue = patientName.value.trim();
    const phoneValue = phone.value.trim();
    const emailValue = email.value.trim();
    const departmentValue = department.value;
    const dateValue = date.value;
    const timeValue = time.value;

    // Check Required Fields
    if (
        nameValue === "" ||
        phoneValue === "" ||
        emailValue === "" ||
        departmentValue === "" ||
        dateValue === "" ||
        timeValue === ""
    ) {
        formMessage.textContent = "Please fill in all required fields.";
        formMessage.style.color = "red";
        return;
    }

    // Check Phone Number
    if (!/^[0-9]+$/.test(phoneValue)) {
        formMessage.textContent = "Please enter numbers only in the phone field.";
        formMessage.style.color = "red";
        return;
    }

    // Check Email
    if (!email.validity.valid) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "red";
        return;
    }

    // Check Appointment Date
    if (dateValue < minDate) {
        formMessage.textContent = "Please select a valid appointment date.";
        formMessage.style.color = "red";
        return;
    }

    // Show Success Message
    formMessage.style.color = "green";

    formMessage.innerHTML = `
        <strong>Appointment Confirmed!</strong><br>
        Thank you, ${nameValue}.<br>
        Department: ${departmentValue}<br>
        Date: ${dateValue}<br>
        Time: ${timeValue}
    `;

    // Reset Form
    appointmentForm.reset();

    // Keep Today's Date as Minimum
    date.min = minDate;

});
