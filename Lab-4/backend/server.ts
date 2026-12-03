import express, { response, type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import "dotenv/config";
import User from "./models/user.js";

//Main Variables
const server: Express = express();
const port: number = 3000;
const { MONGO_URI, JWT_SECRET } = process.env;

//Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//If MONGO_URI or JWT_SECRET is not defined, throw an error
if (!MONGO_URI || !JWT_SECRET) {
  throw new Error(
    "MONGO_URI or JWT_SECRET is not defined in the environment variables",
  );
}

//MongoDB Connection
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () =>
      console.log(`Connected to DB\nServer is listening on port ${port}`),
    ),
  )
  .catch((error) => console.log(error));

//Routes

//GET Root route will redirect to /users

server.get("/", (req, res) => {
  res.redirect("/users");
});

//GET users route
server.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

//POST register route
server.post("/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();
    res
      .status(200)
      .send({ message: `User ${username} registered successfully` });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return res.status(409).send({ message: "Username already exists" });
    }
  }
});

//POST login route to authenticate user and return JWT token
server.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    // first check if user exists on the DB
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    // if user exists, compare the password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .send({ message: "Incorrect username or password" });
    }
    const token = jwt.sign({ id: user._id, username }, JWT_SECRET, {
      expiresIn: "1h",
    });
    res.status(200).send({ token: token, message: "User is authenticated" });
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});
