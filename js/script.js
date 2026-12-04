// List of clinic departments (Array)
const clinicDepartments = [
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dentistry",
    "Ophthalmology"
];

// Matching doctors from doctors.html for live preview strip (Object)
const departmentDoctors = {
    Cardiology: {
        name: "Dr. Ahmed Hassan — Cardiologist",
        days: "Available: Saturday, Monday, Wednesday",
        photo: "images/doctor1.jpg"
    },
    Neurology: {
        name: "Dr. Sara Mohamed — Neurologist",
        days: "Available: Sunday, Tuesday, Thursday",
        photo: "images/doctor2.jpg"
    },
    Orthopedics: {
        name: "Dr. Omar Ali — Orthopedic",
        days: "Available: Saturday, Tuesday, Thursday",
        photo: "images/doctor3.jpg"
    },
    Pediatrics: {
        name: "Dr. Nour Ibrahim — Pediatrician",
        days: "Available: Saturday, Monday, Wednesday",
        photo: "images/doctor4.jpg"
    },
    Dentistry: {
        name: "Dr. Youssef Adel — Dentist",
        days: "Available: Sunday, Monday, Thursday",
        photo: "images/doctor5.jpg"
    },
    Ophthalmology: {
        name: "Dr. Farah Samir — Ophthalmologist",
        days: "Available: Sunday, Tuesday, Wednesday",
        photo: "images/doctor6.jpg"
    }
};

// Helper function: check if phone contains digits only and valid length
function isValidPhone(phone) {
    if (phone.length < 10 || phone.length > 15) {
        return false;
    }

    // Loop through each character to make sure it is a digit (0-9)
    for (let i = 0; i < phone.length; i++) {
        const ch = phone[i];
        if (ch < "0" || ch > "9") {
            return false;
        }
    }

    return true;
}

// Helper function: check if the selected date is in the past
function isPastDate(dateValue) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosenDate = new Date(dateValue + "T00:00:00");
    return chosenDate < today;
}

// Helper function: remove old feedback box and create a new DOM message box
function showMessage(container, title, messages, isSuccess) {
    const oldBox = container.querySelector(".message-box, .ticket-box");
    if (oldBox) {
        oldBox.remove();
    }

    const box = document.createElement("div");
    box.classList.add("message-box");
    box.classList.add(isSuccess ? "message-success" : "message-error");

    const heading = document.createElement("h3");
    heading.textContent = title;
    box.appendChild(heading);

    if (messages.length > 1) {
        const list = document.createElement("ul");
        for (let i = 0; i < messages.length; i++) {
            const item = document.createElement("li");
            item.textContent = messages[i];
            list.appendChild(item);
        }
        box.appendChild(list);
    } else {
        const text = document.createElement("p");
        text.textContent = messages[0];
        box.appendChild(text);
    }

    container.appendChild(box);
}

// Helper function: create a Confirmation Ticket card dynamically in the DOM
function showBookingTicket(container, appointment) {
    const oldBox = container.querySelector(".message-box, .ticket-box");
    if (oldBox) {
        oldBox.remove();
    }

    const refNumber = "CF-" + Math.floor(1000 + Math.random() * 9000);

    const ticket = document.createElement("div");
    ticket.classList.add("ticket-box");

    // Ticket header
    const header = document.createElement("div");
    header.classList.add("ticket-header");

    const badge = document.createElement("span");
    badge.classList.add("ticket-badge");
    badge.textContent = "Confirmed";

    const ref = document.createElement("span");
    ref.classList.add("ticket-ref");
    ref.textContent = "Ref #" + refNumber;

    header.appendChild(badge);
    header.appendChild(ref);
    ticket.appendChild(header);

    // Ticket details (Array of Objects)
    const details = [
        { label: "Patient Name", value: appointment.name },
        { label: "Department", value: appointment.department },
        { label: "Appointment Date", value: appointment.date },
        { label: "Preferred Time", value: appointment.time }
    ];

    const grid = document.createElement("div");
    grid.classList.add("ticket-grid");

    for (let i = 0; i < details.length; i++) {
        const item = document.createElement("div");
        item.classList.add("ticket-item");

        const label = document.createElement("span");
        label.textContent = details[i].label;

        const value = document.createElement("strong");
        value.textContent = details[i].value;

        item.appendChild(label);
        item.appendChild(value);
        grid.appendChild(item);
    }

    ticket.appendChild(grid);
    container.appendChild(ticket);
}

// --------------------------------------------------
// 1. Appointment Form Validation (appointment.html)
// --------------------------------------------------
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    const formMessage = document.getElementById("formMessage");
    const departmentSelect = document.getElementById("department");
    const doctorStrip = document.getElementById("doctorPreviewStrip");
    const stripDoctorImg = document.getElementById("stripDoctorImg");
    const stripDoctorName = document.getElementById("stripDoctorName");
    const stripDoctorDays = document.getElementById("stripDoctorDays");

    // Show the assigned doctor strip when a department is selected
    function updateDoctorStrip() {
        const selected = departmentSelect.value;
        if (doctorStrip && selected && departmentDoctors[selected]) {
            stripDoctorImg.src = departmentDoctors[selected].photo;
            stripDoctorName.textContent = departmentDoctors[selected].name;
            stripDoctorDays.textContent = departmentDoctors[selected].days;
            doctorStrip.classList.add("show");
        } else if (doctorStrip) {
            doctorStrip.classList.remove("show");
        }
    }

    departmentSelect.addEventListener("change", updateDoctorStrip);

    // Auto-select department if coming from Doctors or Departments page (?dept=...)
    const params = new URLSearchParams(window.location.search);
    const chosenDept = params.get("dept");
    if (chosenDept && clinicDepartments.includes(chosenDept)) {
        departmentSelect.value = chosenDept;
    }
    updateDoctorStrip();

    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Store form values in an Object
        const appointment = {
            name: document.getElementById("patientName").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            email: document.getElementById("email").value.trim(),
            department: departmentSelect.value,
            date: document.getElementById("date").value,
            time: document.getElementById("time").value,
            notes: document.getElementById("notes").value.trim()
        };

        // Collect validation errors in an Array
        let errors = [];

        if (appointment.name === "") {
            errors.push("Please enter the patient's full name.");
        }

        if (appointment.phone === "") {
            errors.push("Please enter a phone number.");
        } else if (!isValidPhone(appointment.phone)) {
            errors.push("Phone number must contain digits only (10 to 15 digits).");
        }

        if (appointment.email === "" || !appointment.email.includes("@")) {
            errors.push("Please enter a valid email address.");
        }

        if (appointment.department === "" || !clinicDepartments.includes(appointment.department)) {
            errors.push("Please choose a medical department.");
        }

        if (appointment.date === "") {
            errors.push("Please choose an appointment date.");
        } else if (isPastDate(appointment.date)) {
            errors.push("The appointment date cannot be in the past.");
        }

        if (appointment.time === "") {
            errors.push("Please choose an appointment time.");
        }

        // Display errors or confirmation ticket
        if (errors.length > 0) {
            showMessage(formMessage, "Please fix the following:", errors, false);
        } else {
            showBookingTicket(formMessage, appointment);
            appointmentForm.reset();
            updateDoctorStrip();
        }
    });
}

// --------------------------------------------------
// 2. Doctors Department Filter (doctors.html - Bonus)
// --------------------------------------------------
const filterButtons = document.querySelectorAll(".filter-btn");
const doctorCards = document.querySelectorAll(".doctor-card");

function filterDoctors(selectedDepartment) {
    for (let i = 0; i < doctorCards.length; i++) {
        const cardDepartment = doctorCards[i].getAttribute("data-department");

        if (selectedDepartment === "All" || cardDepartment === selectedDepartment) {
            doctorCards[i].style.display = "block";
        } else {
            doctorCards[i].style.display = "none";
        }
    }
}

if (filterButtons.length > 0) {
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            this.classList.add("active");

            const selected = this.getAttribute("data-filter");
            filterDoctors(selected);
        });
    }
}

// --------------------------------------------------
// 3. News Read More Toggle (news.html)
// --------------------------------------------------
const readMoreButtons = document.querySelectorAll(".read-more-btn");

if (readMoreButtons.length > 0) {
    for (let i = 0; i < readMoreButtons.length; i++) {
        readMoreButtons[i].addEventListener("click", function () {
            const extraText = this.previousElementSibling;
            extraText.classList.toggle("show");

            if (extraText.classList.contains("show")) {
                this.textContent = "Show Less";
            } else {
                this.textContent = "Read More";
            }
        });
    }
}

// --------------------------------------------------
// 4. Contact Message Form (contact.html)
// --------------------------------------------------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const contactResult = document.getElementById("contactResult");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const senderName = document.getElementById("contactName").value.trim();
        const senderEmail = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        let errors = [];

        if (senderName === "") {
            errors.push("Please enter your name.");
        }
        if (senderEmail === "" || !senderEmail.includes("@")) {
            errors.push("Please enter a valid email address.");
        }
        if (subject === "") {
            errors.push("Please enter a subject.");
        }
        if (message === "") {
            errors.push("Please write your message.");
        }

        if (errors.length > 0) {
            showMessage(contactResult, "Please complete the form:", errors, false);
        } else {
            showMessage(
                contactResult,
                "Message Sent",
                ["Thank you, " + senderName + "! Our clinic team received your message and will reply soon."],
                true
            );
            contactForm.reset();
        }
    });
}
