const asyncHandler = require('express-async-handler')
const Contact = require("../models/contactModel.js")

const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({userId : req.user.id});
    res.status(200).json(contacts);
});

const createContact = asyncHandler(async (req, res) => {

    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        return res.status(400).json({
            message: "All fields are required"
        })
    }
    const contact = await Contact.create({
        userId: req.user.id,
        name : name,
        email : email,
        phone : phone
    })
    res.status(201).json({
        message:"Contact Created",
        contact
    })
});

const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        return res.status(404).json({
            message : "Contact not found"
        })
    }
    if(contact.userId.toString() !== req.user.id){
        return res.status(403).json({
            message : "Not authorized to access this contact"
        })
    }
    res.status(200).json({contact});
});

const updateContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        return res.status(404).json({
            message : "Contact not found"
        })
    }
    if(contact.userId.toString() !== req.user.id){
        return res.status(403).json({
            message : "Not authorized to update this contact"
        })
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    );
    res.status(200).json({updatedContact});
});

const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        return res.status(404).json({
            message : "Contact not found"
        })
    }
    if(contact.userId.toString() !== req.user.id){
        return res.status(403).json({
            message : "Not authorized to delete this contact"
        })
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json({deletedContact: contact});
});

module.exports = { getContact, createContact, getContacts, updateContact, deleteContact }