class User {
    sendMessage(message) {
        throw new Error("sendMessage() must be implemented");
    }

    receiveMessage(message) {
        throw new Error("receiveMessage() must be implemented");
    }
}

module.exports = User;
