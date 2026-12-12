const Student = require("./Student");
const UniversityChat = require("./UnivercityChat");

const chat = new UniversityChat();

const ali = new Student("Ali", chat);
const vali = new Student("Vali", chat);
const sardor = new Student("Sardor", chat);

chat.addStudent(ali);
chat.addStudent(vali);
chat.addStudent(sardor);

ali.sendMessage("Hello everyone!");
vali.sendMessage("Hello Ali!");
