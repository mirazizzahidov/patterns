const User = require("./User");

class Student extends User {
    constructor(name, chat) {
        super();
        this.name = name;
        this.chat = chat;
    }

    sendMessage(message) {
        this.chat.sendMessage(message, this);
    }

    receiveMessage(message) {
        console.log(`${this.name} received: ${message}`);
    }
}

module.exports = Student;
