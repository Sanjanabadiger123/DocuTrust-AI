
const signup = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide name, email and password."
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters."
        });
    }

    return res.status(501).json({
        success: false,
        message: "Signup validation completed. Database integration is pending."
    });
};

const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide email and password."
        });
    }

    return res.status(501).json({
        success: false,
        message: "Login validation completed. Database integration is pending."
    });
};

module.exports = { signup, login };
