/**
 * @file classItem.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The classItem.js model file for the student organizer single page application.
 */
'use strict';

import { Sanitizer } from '../sanitizer.js';

export class ClassItem {

    #ClassID;
    #UserID;
    #ClassName;
    #Instructor;
    #ClassStart;
    #ClassEnd;
    #ClassStatus;
    #ClassSubject;
    #ClassDescription;

    /**
     * The cosntructor for the newly created class object
     * @param {UniqueIdentifier} classId The unique identifier for the class id
     * @param {UniqueIdentifier} userId The unique identifier for the user id the class is associated with
     * @param {string} className The string for the className property
     * @param {string} classSubject The string for the classSubject property
     * @param {string} classDescription The string for the classDescription property
     * @param {string} instructor The string for the instructor property
     * @param {Date} classStart The date for the classStart property
     * @param {Date} classEnd The date for the classEnd property
     * @param {string} classStatus The string for the classStatus property
     */
    constructor(classId, userId, className, classSubject, classDescription, instructor, classStart, classEnd, classStatus) {
        this.#ClassID = classId;
        this.#UserID = userId;
        this.#ClassName = className;
        this.#ClassSubject = classSubject;
        this.#ClassDescription = classDescription;
        this.#Instructor = instructor;
        this.#ClassStart = classStart;
        this.#ClassEnd = classEnd;
        this.#ClassStatus = classStatus;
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
     * Returns this objects class name
     * @returns this object's class name
     */
    getClassName() {
        return this.#ClassName;
    }

    /**
     * Validates the given value and sets this objects class name to the parameter given
     * @param {string} value the given value
     */
    setClassName(value) {
        if (this.validate(value, 1, 50)) {
            this.#ClassName = value;
        }
        else {
            console.log("Could not set the class name");
        }
    }

    /**
     * Returns this object's class subject
     * @returns this object's class subject
     */
    getClassSubject() {
        return this.#ClassSubject;
    }

    /**
     * Validates the given value and sets this objects class subject to the parameter given
     * @param {string} value the given value
     */
    setClassSubject(value) {
        if (this.validate(value, 1, 100)) {
            this.#ClassSubject = value;
        }
        else {
            console.log("Could not set the class subject");
        }
    }

    /**
     * Returns this object's class description
     * @returns this object's class decsription
     */
    getClassDescription() {
        return this.#ClassDescription;
    }

    /**
     * Validates the given value and sets this objects class description to the parameter given
     * @param {string} value the given value 
     */
    setClassDescription(value) {
        if (this.validate(value, 0, 500)) {
            this.#ClassDescription = value;
        }
        else {
            console.log("Could not set the class description");
        }
    }

    /**
     * Returns this object's instructor
     * @returns this object's instructor
     */
    getInstructor() {
        return this.#Instructor;
    }

    /**
     * Validates the given value and sets this objects class instructor to the parameter given
     * @param {string} value the given value
     */
    setInstructor(value) {
        if (this.validate(value, 1, 50)) {
            this.#Instructor = value;
        }
        else {
            console.log("Could not set the instructor")
        }
    }

    /**
     * Returns this object's class start property
     * @returns this object's ClassStart
     */
    getClassStart() {
        return this.#ClassStart;
    }

    /**
     * Validates the given value and sets this objects class start date to the parameter given
     * @param {Date} value the given value
     */
    setClassStart(value) {
        if (this.validate(value, 10, 10)) {
            this.#ClassStart = value;
        }
        else {
            console.log("Could not Set the Class Start Date")
        }

    }

    /**
     * Returns this object's class end property
     * @returns this object's ClassEnd
     */
    getClassEnd() {
        return this.#ClassEnd;
    }
    
    /**
     * Validates the given value and sets this objects class end date to the parameter given
     * @param {Date} value the given value
     */
    setClassEnd(value) {
        if (this.validate(value, 10, 10)) {
            this.#ClassEnd = value;
        }
        else {
            console.log("Could not Set the Class End Date")
        }
    }

    /**
     * Returns this object's class status
     * @returns this object's class status
     */
    getClassStatus() {
        return this.#ClassStatus;
    }

    /**
     * Validates the given value and sets this objects class status to the parameter given
     * @param {string} value the given value
     */
    setClassStatus(value) {
        if (this.validate(value, 1, 20)) {
            this.#ClassStatus = value;
        }
        else {
            console.log("Could not Set the Class Status")
        }

    }

    /**
     * Returns this object's property information as a string
     * @returns string of this object's property information
     */
    toString() {
        return `Class Name: ${this.#ClassName} || Subject: ${this.#ClassSubject} || Description: ${this.#ClassDescription} || Instructor: ${this.#Instructor} || Class Start: ` +
            `${this.#ClassStart} || Class End: ${this.#ClassEnd} || Class Status: ${this.#ClassStatus}`;
    }

    /**
     * Returns this object's property information as a JSON object
     * @returns JSON object of this object's property information
     */
    toJSON() {
        return {
            ClassID: this.#ClassID,
            UserID: this.#UserID,
            ClassName: this.#ClassName,
            ClassSubject: this.#ClassSubject,
            ClassDescription: this.#ClassDescription,
            Instructor: this.#Instructor,
            ClassStart: this.#ClassStart,
            ClassEnd: this.#ClassEnd,
            ClassStatus: this.#ClassStatus,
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