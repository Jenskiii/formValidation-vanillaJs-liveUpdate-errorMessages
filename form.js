const form = document.querySelector("form");
// select all inputs + textarea
const fields = form.querySelectorAll("input, textarea");

//  check if field is valid
function validateField(field) {
  // grab error message
  // if field = radio: select fieldset
  // else: select element that is provided in function /// in this case input
  // see third line from, form.addeventlistener
  const errorMessage =
    field.type === "radio"
      ? field.closest("fieldset").querySelector(".error-message")
      : field.parentElement.querySelector(".error-message");

  // input not valid show error
  if (!field.validity.valid) {
    errorMessage.textContent = field.dataset.error || "This field is required";
    return false;
  }

  // remove error message if true
  errorMessage.textContent = "";
  return true;
}

// remove red line after input is valid
form.querySelectorAll("inputs, textarea").forEach((input) => {
  input.addEventListener("blur", () => {
    validateField(input);
  });
});

// FORM
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Loop through all fields
  fields.forEach((field) => {
    const fieldValid = validateField(field);

    if (!fieldValid) {
      isValid = false;
    }
  });

  if (isValid) {
    // submit form
    form.reset();
  } else {
    // if field is invalid focus on that element
    form.querySelector(":invalid").focus();
  }
});

// // remove error message if value is valid
fields.forEach((field) => {
  field.addEventListener("input", function () {
    // checks if fields are valid
    const fieldValid = validateField(field);

    // select fieldset or input based if item = radiobutton(fieldset) or input
    const errorMessage =
      field.type === "radio"
        ? field.closest("fieldset").querySelector(".error-message")
        : field.parentElement.querySelector(".error-message");

    // remove error message when input is valid
    if (fieldValid) {
      errorMessage.textContent = "";
    }
  });
});
