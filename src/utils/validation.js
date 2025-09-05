function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePassword(password) {
    return password.length >= 6; // Minimum length of 6 characters
}

function validateSignupForm(data) {
    const { username, email, password } = data;
    const errors = {};

    if (!username) {
        errors.username = "Username is required.";
    }

    if (!validateEmail(email)) {
        errors.email = "Invalid email format.";
    }

    if (!validatePassword(password)) {
        errors.password = "Password must be at least 6 characters long.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}

function validateLoginForm(data) {
    const { email, password } = data;
    const errors = {};

    if (!validateEmail(email)) {
        errors.email = "Invalid email format.";
    }

    if (!validatePassword(password)) {
        errors.password = "Password must be at least 6 characters long.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}

export { validateSignupForm, validateLoginForm };