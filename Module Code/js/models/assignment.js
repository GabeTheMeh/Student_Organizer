/**
 * @file assignment.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The assignment.js model file for the student organizer single page application.
 */
'use strict';

import { Sanitizer } from '../sanitizer.js';

export class Assignment {

    #AssignmentID;
    #ClassID;
    #UserID;
    #AssignmentName;
    #AssignmentInfo;
    #DueDate;
    #Status;

    /**
     * The constructor for the newly created assignment object
     * @param {UniqueIdentifier} assignmentId The unique identifier for the assignment object
     * @param {UniqueIdentifier} classId The unique identifier for the class object this assignment is associated with
     * @param {UniqueIdentifier} userID The unique identifier for the user object this assignment is associated with
     * @param {string} assignmentName The name property of the assignment object
     * @param {string} assignmentInfo The description property of the assignment object
     * @param {Date} dueDate The due date property of the assignment object
     * @param {string} status The status property of the assignment object
     */
    constructor(assignmentId, classId, userID, assignmentName, assignmentInfo, dueDate, status) {
        this.#AssignmentID = assignmentId;
        this.#ClassID = classId;
        this.#UserID = userID;
        this.#AssignmentName = assignmentName;
        this.#AssignmentInfo = assignmentInfo;
        this.#DueDate = dueDate;
        this.#Status = status;
    }

    /**
     * Returns this object's assignment id
     * @returns This object's AssignmentID
     */
    getAssignmentID() {
        return this.#AssignmentID;
    }

    /**
     * Returns this object's class id
     * @returns This object's ClassID
     */
    getClassID() {
        return this.#ClassID;
    }

    /**
     * Returns this object's user id
     * @returns This object's UserID
     */
    getUserID() {
        return this.#UserID;
    }

    /**
     * Returns this object's assignment naem
     * @returns This object's AssignmentName
     */
    getAssignmentName() {
        return this.#AssignmentName;
    }

    /**
     * Validates the given value and sets this objects assignment name to the parameter given
     * @param {string} value the given parameter
     */
    setAssignmentName(value) {
        if (this.validate(value, 1, 50)) {
            this.#AssignmentName = value;
        }
    }

    /**
     * Return this object's assignment info
     * @returns This object's AssignmentInfo
     */
    getAssignmentInfo() {
        return this.#AssignmentInfo;
    }

    /**
     * Validates the given value and sets this objects assignment description to the parameter given
     * @param {string} value the given parameter
     */
    setAssignmentInfo(value) {
        if (this.validate(value, 1, 1000)) {
            this.#AssignmentInfo = value;
        }
    }

    /**
     * Return this object's due date
     * @returns This object's DueDate
     */
    getDueDate() {
        return this.#DueDate
    }

    /**
     * Validates the given value and sets this objects assignment due date to the parameter given
     * @param {Date} value the given parameter
     */
    setDueDate(value) {
        if (this.validate(value, 10, 10)) {
            this.#DueDate = value;
        }
    }

    /**
     * Return this object's satus
     * @returns This object's status
     */
    getStatus() {
        return this.#Status;
    }

    /**
     * Validates the given value and sets this objects assignment status to the parameter given
     * @param {string} value the given parameter
     */
    setStatus(value) {
        if (this.validate(value, 1, 10)) {
            this.#Status = value;
        }
    }

    /**
     * Returns a string of this object's property information
     * @returns This object's information in a string
     */
    toString() {
        return `Assignment: ${this.#AssignmentName} || Assignment Info: ${this.#AssignmentInfo} || `
            + `Due Date: ${this.#DueDate} || Status: ${this.#Status}`;
    }

    /**
     * Returns this object's information as a json object
     * @returns This object's information as a json object
     */
    toJSON() {
        return {
            AssignmentID: this.#AssignmentID,
            ClassID: this.#ClassID,
            UserID: this.#UserID,
            AssignmentName: this.#AssignmentName,
            AssignmentInfo: this.#AssignmentInfo,
            DueDate: this.#DueDate,
            Status: this.#Status,
        }
    }

    /**
     * Validates the given value with the min/max character values
     * @param {string/date} value the given value 
     * @param {int} min The minimum number of characters the value must have
     * @param {int} max The maximum number of characters the value must not exceed
     * @returns Boolean on the result of the validation
     */
    validate(value, min, max) {
        if (!Sanitizer.validateLength(value, min, max)) {
            return false;
        }
        if (!Sanitizer.validateRequired(value)) {
            return false;
        }
        return true;
    }
}