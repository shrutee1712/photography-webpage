// Select the form container
const formContainer = document.getElementById("form-container");

// Create form element
const form = document.createElement("form");
form.classList.add("booking-form");
form.setAttribute("method", "POST");

// Helper function: form group
function createFormGroup(labelText, inputElement) {
    const group = document.createElement("div");
    group.classList.add("form-group");

    const label = document.createElement("label");
    label.textContent = labelText;

    group.appendChild(label);
    group.appendChild(inputElement);
    return group;
}

// Helper: row of groups
function createFormRow(...groups) {
    const row = document.createElement("div");
    row.classList.add("form-row");
    groups.forEach(g => row.appendChild(g));
    return row;
}

// Helper: service category with checkboxes
function createServiceCategory(icon, title, services) {
    const category = document.createElement("div");
    category.classList.add("service-category");

    const heading = document.createElement("h4");
    heading.innerHTML = `<i class="${icon}"></i> ${title}`;
    category.appendChild(heading);

    const optionsDiv = document.createElement("div");
    optionsDiv.classList.add("service-options");

    services.forEach(service => {
        const optionDiv = document.createElement("div");
        optionDiv.classList.add("service-option");

        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = service.value;
        input.name = "services";
        input.value = service.value;

        const label = document.createElement("label");
        label.setAttribute("for", service.value);
        label.textContent = service.label;

        optionDiv.appendChild(input);
        optionDiv.appendChild(label);
        optionsDiv.appendChild(optionDiv);
    });

    category.appendChild(optionsDiv);
    return category;
}

/* ------------------------
   Create Inputs
------------------------- */
const nameInput = document.createElement("input");
nameInput.type = "text";
nameInput.name = "name";
nameInput.required = true;

const emailInput = document.createElement("input");
emailInput.type = "email";
emailInput.name = "email";
emailInput.required = true;

const phoneInput = document.createElement("input");
phoneInput.type = "tel";
phoneInput.name = "phone";
phoneInput.required = true;

const dateInput = document.createElement("input");
dateInput.type = "date";
dateInput.name = "date";

const eventType = document.createElement("select");
eventType.name = "event-type";
eventType.required = true;
["Select event type","Wedding","Pre-Wedding Shoot","Maternity Shoot","Portrait Session","Corporate Event","Other"]
.forEach(opt => {
    const option = document.createElement("option");
    option.value = opt.toLowerCase().replace(/\s+/g,"-");
    option.textContent = opt;
    if (opt === "Select event type") option.value = "";
    eventType.appendChild(option);
});

// Location
const locationInput = document.createElement("input");
locationInput.type = "text";
locationInput.name = "location";
locationInput.placeholder = "Venue name and address";

// Special requests
const messageInput = document.createElement("textarea");
messageInput.name = "message";
messageInput.placeholder = "Tell us about your vision...";

// How did you hear about us?
const hearSelect = document.createElement("select");
hearSelect.name = "hear-about";
["Select an option","Social Media","Search Engine","Friend/Family","Previous Client","Other"]
.forEach(opt => {
    const option = document.createElement("option");
    option.value = opt.toLowerCase().replace("/","-");
    option.textContent = opt;
    if (opt === "Select an option") option.value = "";
    hearSelect.appendChild(option);
});

/* ------------------------
   Assemble Form
------------------------- */
form.appendChild(createFormRow(
    createFormGroup("Full Name", nameInput),
    createFormGroup("Email Address", emailInput)
));

form.appendChild(createFormRow(
    createFormGroup("Phone Number", phoneInput),
    createFormGroup("Event Date", dateInput)
));

form.appendChild(createFormGroup("Event Type", eventType));

// Service categories
form.appendChild(createServiceCategory("fas fa-camera", "Photography Services", [
    {value: "wedding-photo", label: "Wedding Photography"},
    {value: "prewedding-photo", label: "Pre-Wedding Shoot"},
    {value: "maternity-photo", label: "Maternity Shoot"},
    {value: "portrait-photo", label: "Portrait Session"}
]));

form.appendChild(createServiceCategory("fas fa-video", "Cinematography Services", [
    {value: "wedding-video", label: "Wedding Videography"},
    {value: "prewedding-video", label: "Pre-Wedding Film"},
    {value: "highlight-video", label: "Event Highlights"},
    {value: "documentary", label: "Documentary Style"}
]));

form.appendChild(createServiceCategory("fas fa-drone-alt", "Drone Services", [
    {value: "aerial-photo", label: "Aerial Photography"},
    {value: "aerial-video", label: "Aerial Videography"},
    {value: "property-drone", label: "Property Shoots"}
]));

form.appendChild(createFormGroup("Event Location", locationInput));
form.appendChild(createFormGroup("Special Requests", messageInput));
form.appendChild(createFormGroup("How did you hear about us?", hearSelect));

// Submit Button
const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.classList.add("submit-button");
submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Booking Request';
form.appendChild(submitBtn);

// Add form into container
formContainer.appendChild(form);

/* ------------------------
   Handle Form Submission
------------------------- */
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(form);
    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        date: formData.get("date"),
        eventType: formData.get("event-type"),
        location: formData.get("location"),
        message: formData.get("message"),
        hearAbout: formData.get("hear-about"),
        services: formData.getAll("services"),
    };

    console.log("Booking Data:", data);
    alert(`✅ Thank you ${data.name}, your booking request has been submitted!`);
    form.reset();
});
