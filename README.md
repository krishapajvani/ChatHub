# 🚀💬 ChatHub  

ChatHub  built with **Node.js**, **Express**, **MongoDB**, and **EJS**.
It allows users to **send, update, and delete messages** in real-time! 🗨️

---

## 🌟 Features

* 💬 Create messages (CRUD)
* ✏️ Update messages
* ❌ Delete messages
* 🗄️ Data stored in MongoDB
* 📱 Responsive UI using EJS & Bootstrap

---

## 🛠 Tech Stack

* ⚡ **Backend:** Node.js, Express.js
* 🗄️ **Database:** MongoDB
* 🎨 **Frontend:** EJS, Bootstrap, HTML, CSS

---

## 💻 Prerequisites

Before running ChatHub, make sure you have installed:

1. **Node.js & npm**

   * Download & install: [https://nodejs.org/](https://nodejs.org/)
   * Verify installation:

     ```
     node -v
     npm -v
     ```

2. **MongoDB**

   * Install: [https://www.mongodb.com/docs/manual/installation/](https://www.mongodb.com/docs/manual/installation/)
   * Start server:

     ```
     mongod
     ```
   * View database in **MongoDB Compass** or **Mongo shell** 🗄️

---

## 🛠 Installation & Setup

1. **Clone the repository**

   ```
   git clone https://github.com/yourusername/chathub.git
   cd chathub
   ```

2. **Install dependencies**

   ```
   npm install express ejs mongoose body-parser dotenv
   ```

   *(Or just `npm install` if `package.json` is included)*

3. **Configure MongoDB**
   Open `db_connect.js` and set the MongoDB URL:

   ```js
   mongoose.connect('mongodb://127.0.0.1:27017/chathub', { useNewUrlParser: true, useUnifiedTopology: true });
   ```

4. **Run the project**

   ```
   node index.js
   ```

   Or with auto-restart:

   ```
   npm install -g nodemon
   nodemon index.js
   ```

5. **Open in browser** 🌐
   Visit: `http://localhost:3000`

---

## 🚀 How to Use ChatHub

1. **Create a message** 💬

   * Enter your name and message in the input fields
   * Click **Send**

2. **Update a message** ✏️

   * Click **Edit** on any message
   * Modify the content and save

3. **Delete a message** ❌

   * Click **Delete** on any message

4. **View all messages** 🗄️

   * All messages are stored in MongoDB under the `chathub` database in the `chats` collection

---

## 📸 Screenshots

<img width="1912" height="788" alt="image" src="https://github.com/user-attachments/assets/f8cd9bc0-ff83-465d-af49-9d7b6698b85c" />

---

## 🌐 Live Demo

Try ChatHub live here:

---

## 🎓 Learning Credit

Built while learning from **Apna College**
Strengthened skills in **Node.js, Express, MongoDB, and CRUD operations**. 🎉

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## ⚖️ License

This project is licensed under **MIT License**. 📝

