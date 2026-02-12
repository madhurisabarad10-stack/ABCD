import express from "express";

import { createNotes, deleteNotes,getAllNotes, updateNotes } form
"../controllers/notesController.js";

const router = express.Router();


router.get("/",(req, res) => {
    res.statuts(200).send("you got 5 notes");
});
router.post("/",(req, res) => {
    res.statuts(201).json({ message:"Note created successfully"});
});
router.put("/",(req, res) => {
    res.statuts(200).json({ message:"Note updated successfully"});
});
router.delete("/",(req, res) => {
    res.statuts(200).json({ message:"Note deleted successfully"});
});