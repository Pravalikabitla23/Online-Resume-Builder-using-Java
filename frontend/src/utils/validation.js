export const PATTERNS = {
    EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{10,}$/,
    PHONE: /^[+]?[0-9\s-]{10,15}$/,
    FULL_NAME: /^[a-zA-Z\s.-]{3,80}$/,
    DATE_DDMMYYYY: /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/,
    URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
};

export const validateEmail = (email) => {
    if (!email) return "Email is required";
    if (!PATTERNS.EMAIL.test(email.trim())) return "Please enter a valid email address (e.g., name@example.com)";
    return null;
};

export const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (!PATTERNS.PASSWORD.test(password)) {
        return "Password must be at least 10 chars, with Upper, Lower, Number & Special char";
    }
    return null;
};

export const validateFullName = (name) => {
    if (!name) return "Full Name is required";
    if (!PATTERNS.FULL_NAME.test(name.trim())) return "Name must be 3-80 chars (letters, spaces, dots, hyphens only)";
    return null;
};

export const validatePhone = (phone) => {
    if (!phone) return "Phone is required";
    if (!PATTERNS.PHONE.test(phone.trim())) return "Phone must be 10-15 digits";
    return null;
};

export const validateDate = (dateString) => {
    if (!dateString) return "Date is required";
    // Assuming YYYY-MM-DD for HTML date inputs, or DD-MM-YYYY for text
    // If using <input type="date">, value is YYYY-MM-DD
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid date";
    return null;
};

export const validateAge = (dobString) => {
    const error = validateDate(dobString);
    if (error) return error;

    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    if (age < 16 || age > 65) return "You must be between 16 and 65 years old";
    return null;
};

export const validateResume = (data) => {
    const errors = {};

    // Personal Info
    const nameErr = validateFullName(data.fullName);
    if (nameErr) errors.fullName = nameErr;

    const emailErr = validateEmail(data.email);
    if (emailErr) errors.email = emailErr;

    const phoneErr = validatePhone(data.phone);
    if (phoneErr) errors.phone = phoneErr;

    if (data.summary && (data.summary.length < 50 || data.summary.length > 400)) {
        errors.summary = "Summary must be between 50 and 400 characters";
    }

    // Education
    if (!data.education || data.education.length === 0) {
        errors.education = "At least one education entry is required";
    } else {
        data.education.forEach((edu, index) => {
            if (!edu.institution || edu.institution.length < 2) errors[`education_${index}_institution`] = "Institution required";
            if (!edu.degree || edu.degree.length < 2) errors[`education_${index}_degree`] = "Degree required";
            if (!edu.year) errors[`education_${index}_year`] = "Year required";
        });
    }

    // Experience
    if (data.experience && data.experience.length > 0) {
        data.experience.forEach((exp, index) => {
            if (!exp.company || exp.company.length < 2) errors[`experience_${index}_company`] = "Company required";
            if (!exp.role || exp.role.length < 2) errors[`experience_${index}_role`] = "Role required";
            if (!exp.duration) errors[`experience_${index}_duration`] = "Duration required";
            if (!exp.description || exp.description.length < 10) errors[`experience_${index}_description`] = "Description too short";
        });
    }

    // Skills
    if (!data.skills || data.skills.length < 3) {
        errors.skills = "At least 3 skills are required";
    }

    return errors;
};
