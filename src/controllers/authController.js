const { pool } = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register a new user

exports.registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body ?? {};

    const fullName =
      req.body?.fullName ?? req.body?.full_name ?? req.body?.name;

    // Validate required fields
    if (!username || !email || !password || !fullName) {
      return res.status(400).json({
        message: "Username, full name, email, and password are required",
      });
    }

    // Ensure password is a string
    if (typeof password !== "string") {
      return res.status(400).json({
        message: "Password must be a string",
      });
    }

    // Check existing user
    const [existingUser] = await pool.execute(
      "SELECT user_id FROM users WHERE email = ?",
      [email],
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert user
    const [result] = await pool.execute(
      `INSERT INTO users
       (username, email, password, full_name, role)
       VALUES (?, ?, ?, ?, ?)`,
      [username, email, hashedPassword, fullName, "customer"],
    );

    return res.status(201).json({
      message: "User registered successfully",
      userId: result.insertId,
    });
  } catch (error) {
    console.error("Error registering user:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const [users] = await pool.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = users[0];

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user.user_id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    // Return token and user information
    return res.status(200).json({
      message: "Login successful",
      token: token,
      user: {
        id: user.user_id,
        username: user.username,
        email: user.email,
        fullName: user.full_name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error logging in user:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
