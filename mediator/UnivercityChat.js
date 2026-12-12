const Chat = require("./chat");

class UniversityChat extends Chat {
    constructor() {
        super();
        this.students = [];
    }

    addStudent(student) {
        this.students.push(student);
    }

    sendMessage(message, sender) {
        this.students.forEach(student => {
            if (student !== sender) {
                student.receiveMessage(
                    `${sender.name}: ${message}`
                );
            }
        });
    }
}

module.exports = UniversityChat;