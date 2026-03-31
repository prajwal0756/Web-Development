const form = document.getElementById("registrationForm");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    function setError(input, message) {
        input.classList.add("error-input");
        input.parentElement.querySelector(".error").textContent = message;
        valid = false;
    }

    function setSuccess(input) {
        input.classList.remove("error-input");
        input.parentElement.querySelector(".error").textContent = "";
    }

    const username = document.getElementById("username");
    const fullname = document.getElementById("fullname");
    const role = document.getElementById("role");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const age = document.getElementById("age");
    const course = document.getElementById("course");
    const terms = document.getElementById("terms");
    const gender = document.querySelector('input[name="gender"]:checked');

    if (username.value.trim() === "")
        setError(username, "Username required");
    else setSuccess(username);

    if (fullname.value.trim() === "")
        setError(fullname, "Full name required");
    else setSuccess(fullname);

    if (role.value === "")
        setError(role, "Please select a role");
    else setSuccess(role);

    const emailValue = email.value.trim();

    if (emailValue === "") {
        setError(email, "Email required");
    } else {
        if (role.value === "student" && !emailValue.endsWith("@student.edu.np"))
            setError(email, "Student email must end with @student.edu.np");
        else if (role.value === "teacher" && !emailValue.endsWith("@tutor.edu.np"))
            setError(email, "Teacher email must end with @tutor.edu.np");
        else
            setSuccess(email);
    }

    if (password.value.length < 6)
        setError(password, "Password must be at least 6 characters");
    else setSuccess(password);

    if (confirmPassword.value !== password.value)
        setError(confirmPassword, "Passwords do not match");
    else setSuccess(confirmPassword);

    if (age.value === "" || age.value < 10)
        setError(age, "Enter a valid age");
    else setSuccess(age);

    const genderError = document.querySelector('input[name="gender"]').closest('.form-group').querySelector('.error');
    if (!gender) {
        genderError.textContent = "Select gender";
        valid = false;
    } else {
        genderError.textContent = "";
    }

    if (course.value.trim() === "")
        setError(course, "Course required");
    else setSuccess(course);

    const termsError = terms.closest('.form-group').querySelector('.error');
    if (!terms.checked) {
        termsError.textContent = "You must accept terms";
        valid = false;
    } else {
        termsError.textContent = "";
    }

    if (valid) {
        alert("Registration Successful!");
        form.reset();
    }
});