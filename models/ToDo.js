
const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({

    title: {
        type: "String",
        required: true,
    },
    description: {
        type: "String",
    },

})
const ToDoModel = mongoose.model('todo', TodoSchema);
module.exports = ToDoModel;

// or modele.exports = mongoose.model("todo", TodoSchema )
