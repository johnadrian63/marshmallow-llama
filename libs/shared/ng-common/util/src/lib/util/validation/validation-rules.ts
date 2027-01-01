export const VALIDATION_RULES = {
    common: {
        required: {
            message: "This field is required."
        },
    },
    email: {
        required: {
            message: "Email address is required.",
        },
        format: {
            message: "Please enter a valid email address."
        }
    },
    password: {
        required: {
            message: "Password is required."
        },
        minLength: {
            value: 8,
            message: `Password must be at least 8 characters long.`,
        },
        maxLength: {
            value: 64,
            message: "Password must not exceed 64 characters.",
        },
    },
    confirmPassword: {
        required: {
            message: "Please confirm your password."
        },
        mismatch: {
            message: "Passwords do not match."
        }
    }
} as const;