const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const cookieParser = require("cookie-parser");
const connectDB = require("./app/config/db");

const app = express();
connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(session({ secret: "secret", resave: false, saveUninitialized: true }));
app.use(flash());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/uploads", express.static("uploads"));
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

const ejsRoutes = require("./app/routes/ejsRoutes");
app.use("/", ejsRoutes);

const adminRoutes = require("./app/routes/adminRoutes");
app.use("/admin", adminRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT}`)
});