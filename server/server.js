import express from "express";
import cors from "cors";
import pg from "pg";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();

const db = new pg.Client({
  host: "localhost",
  port: process.env.POSTGRESQL_PORT || 5432,
  database: "Netflix_GPT",
  user: process.env.POSTGRESQL_USER,
  password: process.env.POSTGRESQL_PASSWORD,
});

const app = express();
const port = process.env.SERVER_PORT || 3000;

db.connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("Database connection error:", err));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.use(cookieParser());

app.post("/api/login", async (req, res) => {
  console.log("Login API hit");
  const { username, password } = req.body;
  const query = "SELECT * FROM users WHERE email = $1";
  const values = [username];
  const result = await db.query(query, values);

  if (result.rows.length > 0) {
    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (passwordMatch) {
      const token = jwt.sign({ email: username }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // HTTPS only
        sameSite: "strict",
        maxAge: 1 * 60 * 60 * 1000,
      });
      res.json({ success: true, message: "Login successful" });
      // res.render("browse.jsx");
    } else {
      res.json({ success: false, message: "Invalid email or password" });
    }
  } else {
    res.json({ success: false, message: "Invalid email or password" });
  }
});

app.post("/api/signup", async (req, res) => {
  const { username, password, fullName, phone } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const query =
    "INSERT INTO users (email, password, full_name, phone_number) VALUES ($1, $2, $3, $4) RETURNING *";
  const values = [username, hashedPassword, fullName, phone];
  const result = await db.query(query, values);
  if (result.rows.length > 0) {
    res.json({ success: true, message: "Signup successful" });
  } else {
    res.json({ success: false, message: "Signup failed" });
  }
});

app.get("/auth/check", (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.json({ user: null });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    res.json({
      user: {
        email: decoded.email,
      },
    });
  } catch (err) {
    res.json({ user: null });
  }
});

app.post("/api/user", (req, res) => {
  try {
    db.query("SELECT full_name, phone_number,email from users where email= $1", [req.body.email], (err, result) => {
      if (err) {
        console.error("Error fetching user data:", err);
        return res.status(500).json({ error: "Internal server error" });
      }
    else{
        if(result.rows.length > 0){
            res.json(result.rows[0]);
        }
    }
  })}
  catch(err) {
    console.error("Error fetching user data:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/logout", (req, res) => {
  res.clearCookie("token",{
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.json({ success: true, message: "Logged out successfully" });
})

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
