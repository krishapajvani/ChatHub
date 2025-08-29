const mongoose = require("mongoose");
const Chat = require("./models/chats.js")

main()
    .then(()=>{
        console.log("Connection successful");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    {
        from: "neha",
        to: "priya",
        msg: "Hello",
        created_at: new Date(),
    },
     {
        from: "tony",
        to: "peter",
        msg: "fruits",
        created_at: new Date(),
    },
     {
        from: "pooja",
        to: "krisha",
        msg: "love you 3000",
        created_at: new Date(),
    },
     {
        from: "purvi",
        to: "jiya",
        msg: "see u soon",
        created_at: new Date(),
    }
];
Chat.insertMany(allChats);


