const mongoose = require("mongoose");


const contactSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "please add the contact name"],

    },
    email: {
        type: String,
        required: [true, "please add the email adress"],
    },
    phone: {
        type: String,
        required: [true, "please add the mobile no"],
    },
}

    , {
        timestamps: true,
    })

module.exports = mongoose.model("contact", contactSchema);