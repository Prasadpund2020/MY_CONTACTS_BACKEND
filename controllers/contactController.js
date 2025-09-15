const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

// @desc Get all contacts
const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
});

// @desc Create a contact
const createContact = asyncHandler(async (req, res) => {
    console.log("Request Body:", req.body);

    const { name, email, phone } = req.body || {};

    if (!name || !email || !phone) {
        return res.status(400).json({ error: "All fields (name, email, phone) are mandatory" });
    }

    const contact = await Contact.create({
        name,
        email,
        phone
    })

    res.status(201).json(contact);
});

// @desc Get a contact by ID
const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("contact not found");

    }
    res.status(200).json(contact);
});

// @desc Update a contact by ID
const updateContact = asyncHandler(async (req, res) => {

    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error("contact not found");
    }
    const updateContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
    )
        ;
    res.status(200).json(updateContact);

});

// @desc Delete a contact by ID
const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
        res.status(404);
        throw new Error("Contact not found");
    }

    res.status(200).json({ message: "Contact deleted successfully", contact });
});

module.exports = { getContact, getContacts, createContact, updateContact, deleteContact };
