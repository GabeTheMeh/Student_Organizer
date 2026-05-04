/**
 * @file note.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The note.js model file for the student organizer single page application.
 */
'use strict';

import { Sanitizer } from '../sanitizer.js';

export class Note {

    #NoteID;
    #AssignmentID;
    #ClassID;
    #UserID;
    #NoteName;
    #NoteContent;

    /**
     * The constructor for the newly created note object
     * @param {UniqueIdentifier} id The unique identifier for the the note id property
     * @param {UniqueIdentifier} assignmentId The unique identifier for the assignment id the note is associated with
     * @param {UniqueIdentifier} classId The unique identifier for the class id the note is associated with
     * @param {UniqueIdentifier} userID The unique identifier for the user id the note is associated with
     * @param {string} noteName The string for the noteName property
     * @param {string} noteContent The string for the noteContent property
     */
    constructor(id, assignmentId, classId, userID, noteName, noteContent) {
        this.#NoteID = id;
        this.#AssignmentID = assignmentId;
        this.#ClassID = classId;
        this.#UserID = userID;
        this.#NoteName = noteName;
        this.#NoteContent = noteContent;
    }

    /**
     * Returns this object's Note id
     * @returns this object's Note id
     */
    getNoteID() {
        return this.#NoteID;
    }

    /**
     * Returns this object's assignment id
     * @returns this object's assignment id
     */
    getAssignmentID() {
        return this.#AssignmentID;
    }

    /**
     * Returns this object's class id
     * @returns this object's class id
     */
    getClassID() {
        return this.#ClassID;
    }

    /**
     * Returns this object's user id
     * @returns this object's user id
     */
    getUserID() {
        return this.#UserID;
    }

    /**
     * Returns this object's note name
     * @returns this object's note name
     */
    getNoteName() {
        return this.#NoteName;
    }

    /**
     * Validates the given value and sets this objects note name to the parameter given
     * @param {string} value the given value
     */
    setNoteName(value) {
        this.#NoteName = value;
    }

    /**
     * Returns this object's note content
     * @returns this object's note content
     */
    getNoteContent() {
        return this.#NoteContent;
    }

    /**
     * Validates the given value and sets this objects note content to the parameter given
     * @param {string} value the given value
     */
    setNoteContent(value) {
        this.#NoteContent = value;
    }

    /**
     * Returns this object's property information as a string
     * @returns string of this object's property information
     */
    toString() {
        return `Note Name: ${this.#NoteName} || Note Content: ${this.#NoteContent}`;
    }

    /**
     * Returns this object's property information as a JSON object
     * @returns JSON object of this object's property information
     */
    toJSON() {
        return {
            NoteID: this.#NoteID,
            AssignmentID: this.#AssignmentID,
            NoteName: this.#NoteName,
            NoteContent: this.#NoteContent
        }
    }

    /**
     * Validates the given value with the min/max character values
     * @param {string/date} value the given value 
     * @param {int} min The minimum number of characters the value must have
     * @param {int} max The maximum number of characters the value must not exceed
     * @returns Boolean on the result of the validation
     */
    validate(value, min, max){
        if(!Sanitizer.validateLength(value, min, max)){
            return false;
        }
        if(!Sanitizer.validateRequired(value)){
            return false;
        }
        return true;
    }
}