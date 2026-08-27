require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const ejsMate = require("ejs-mate");
const nodemailer = require("nodemailer");
const session = require("express-session");
const flash = require("connect-flash");

const port = 8080;

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use(flash());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

app.get("/", (req, res) => {
  res.render("pages/home.ejs");
});

app.get("/new" , (req,res)=>{
  res.render('pages/new.ejs');
});

app.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      // Email will come to you
      to: process.env.EMAIL_USER,

      // Visitor's subject
      subject: `Portfolio Contact: ${subject}`,

      // If you click Reply, it replies to the visitor
      replyTo: email,

      text: `
New message from your portfolio

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `,
    });

    req.flash("success", "Message sent successfully! I'll get back to you soon.");

    res.redirect("/#contact");
  } catch (err) {
    console.error(err);

    req.flash("error","Something went wrong. Please try again.");
    res.status(500).send("Failed to send message.");
  }
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
