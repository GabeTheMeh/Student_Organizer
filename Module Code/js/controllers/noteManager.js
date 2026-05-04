/**
 * @file noteManager.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The noteManager.js controller file for the student organizer single page application.
 */
'use strict';



import { storage } from "../storageHandler.js";
import { Note } from "../models/note.js";
const db = new storage();

export class NoteManager {

    /**
     * Handles generating all of the associated note objects to html from the local storage
     * @param {UniqueIdentifier} assignmentId The unique Identifier for the assignment the notes are associated to
     * @returns Nothing, just when the function needs to be existed based on certain conditions in local storage
     */
    renderNoteList(assignmentId) {
        try {
            const notes = db.getNotesByAssignmentId(assignmentId);
            const listContainer = document.getElementById('noteListContainer');
            if (!listContainer) return;

            listContainer.innerHTML = '';

            if (notes.length === 0) {
                listContainer.innerHTML = '<li>No notes found.</li>';
                return;
            }

            notes.forEach(note => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <strong>${note.NoteName}</strong>
                    <button type="button" onclick="window.app.noteManager.renderNoteDetails('${note.NoteID}')">View</button>
                    <button type="button" onclick="window.app.noteManager.populateNoteForm('${note.NoteID}')">Edit</button>
                    <button type="button" onclick="window.app.noteManager.handleDeleteNote('${note.NoteID}', '${assignmentId}')">Delete</button>
                `;
                listContainer.appendChild(li);
            });
        } catch (ex) {
            console.error("Could not get notes. ", ex);
        }
    }

    /**
     * Handles generating the html for the selected note object information
     * @param {UniqueIdentifier} noteId The unique identifier for the selected note object
     */
    renderNoteDetails(noteId) {
        try {
            const notes = db.getData('notes');
            const noteObj = notes.find(n => n.NoteID === noteId);
            if (noteObj) {
                const detailContainer = document.getElementById('noteDetailsDisplay');
                if (detailContainer) {
                    detailContainer.innerHTML = `
                        <p><strong>Title:</strong> ${noteObj.NoteName}</p>
                        <p><strong>Description:</strong> ${noteObj.NoteContent}</p>
                    `;
                }
                if (window.app && window.app.navigate) {
                    window.app.navigate('noteDetailPanel');
                }
            }
        } catch (ex) {
            console.error("Failed fetching note details. ", ex);
        }
    }

    /**
     * Handles the create function for a new note object and store it in the local storage
     * @param {Event} event The create event button click event for a new note object
     * @param {UniqueIdentifier} currentAssignmentId The unique identifier for the current assignment Id associated to the new note
     * @param {UniqueIdentifier} currentClassId The unique identifier for the current class Id for the note the assignment is associated to
     */
    handleCreateNote(event, currentAssignmentId, currentClassId) {
        if (event) event.preventDefault();
        try {
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : null;
            const userId = currentUser ? (currentUser.UserID) : 'temp-user-id';
            const name = document.getElementById('noteNameInput').value;
            const content = document.getElementById('noteDescriptionInput').value;

            const noteId = db.generateUUID();
            const newNote = new Note(noteId, currentAssignmentId, currentClassId, userId, name, content);

            if (db.createNote(newNote.toJSON())) {
                this.renderNoteList(currentAssignmentId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('assignmentDetailAndNoteListPanel');
                }
                document.getElementById('noteForm').reset();
            }
        } catch (ex) {
            alert("Error creating note: " + ex.message);
        }
    }

    /**
     * Handles the update function for an existing note object and replace the existing data in the local storage
     * @param {Event} event The update event button click event for an existing note object
     * @param {UniqueIdentifier} currentAssignmentId The unique identifier for the current assignment Id associated with the note
     * @param {UniqueIdentifier} currentClassId The unqieu identifier for the current class Id for the note the assignment is associated to
     */
    handleUpdateNote(event, currentAssignmentId, currentClassId) {
        if (event) event.preventDefault();
        try {
            const noteId = document.getElementById('noteIdField').value;
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : null;
            const userId = currentUser ? (currentUser.UserID) : 'temp-user-id';
            const name = document.getElementById('noteNameInput').value;
            const content = document.getElementById('noteDescriptionInput').value;

            const updatedNote = new Note(noteId, currentAssignmentId, currentClassId, userId, name, content);

            if (db.updateNote(updatedNote.toJSON())) {
                this.renderNoteList(currentAssignmentId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('assignmentDetailAndNoteListPanel');
                }
                document.getElementById('noteForm').reset();
            }
        } catch (ex) {
            alert("Error updating note: " + ex.message);
        }
    }

    /**
     * Handles the delete function for an existing note object in local storage
     * @param {UniqueIdentifier} noteId The unique identifier for the selected note objecct to be deleted
     * @param {UniqueIdentifier} currentAssignmentId The unique identifier for the assignment the note object is associated to
     */
    handleDeleteNote(noteId, currentAssignmentId) {
        if (confirm("Are you sure you want to delete this note?")) {
            db.deleteNote(noteId);
            this.renderNoteList(currentAssignmentId);
        }
    }

    /**
     * Handles generating the selected note object's information into the update note form
     * @param {UniqueIdentifier} noteId The unique identifier for the selected note object
     */
    populateNoteForm(noteId) {
        const notes = db.getData('notes');
        const noteObj = notes.find(n => n.NoteID === noteId);
        if (noteObj) {
            document.getElementById('noteIdField').value = noteObj.NoteID;
            document.getElementById('noteNameInput').value = noteObj.NoteName;
            document.getElementById('noteDescriptionInput').value = noteObj.NoteContent;

            if (window.app && window.app.navigate) {
                window.app.navigate('noteAddUpdatePanel');
            }
        }
    }
}