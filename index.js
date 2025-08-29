const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const Chat = require("./models/chats.js");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// MongoDB connection
main()
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// Routes
app.get("/", (req, res) => {
  res.redirect("/chats");
});

// Show all chats
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index", { chats });
});

// New chat form
app.get("/chats/new", (req, res) => {
  res.render("new");
});

// Create chat
app.post("/chats", async (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new Chat({
    from,
    to,
    msg,
    created_at: new Date(),
  });
  await newChat.save();
  res.redirect("/chats");
});

// Edit chat form
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit", { chat });
});

// Update chat
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { from, to, msg } = req.body;
  await Chat.findByIdAndUpdate(id, { from, to, msg });
  res.redirect("/chats");
});

// Delete chat form
app.get("/chats/:id/delete", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("delete", { chat });
});

// Delete chat
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});

app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});
