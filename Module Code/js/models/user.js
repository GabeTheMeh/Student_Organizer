/**
 * @file user.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The user.js model file for the student organizer single page application.
 */
'use strict';

import { Sanitizer } from '../sanitizer.js';

export class User {

    #UserID;
    #Username;
    #PasswordHash;
    #Active;
    #Role;

    /**
     * The constructor for the newly created user
     * @param {string} username The string for the username property
     * @param {UUID} passwordHash The hashed password the passwordHash property
     * @param {string} role The string for the role property, either student or parent
     */
    constructor(username, passwordHash, role) {
        this.#UserID = null;
        this.#Username = username;
        this.#PasswordHash = passwordHash;
        this.#Active = true;
        this.#Role = role;
    }

    /**
     * Returns this object's user id
     * @returns this object's user id
     */
    getUserID() {
        return this.#UserID;
    }

    /**
     * Returns this object's username
     * @returns this object's username
     */
    getUsername() {
        return this.#Username;
    }

    /**
     * Validates the given value and sets this objects username to the parameter given
     * @param {string} value the given value
     */
    setUsername(value) {
        this.#Username = value;
    }

    /**
     * Returns this object's password hash
     * @returns this object's password hash
     */
    getPasswordHash() {
        return this.#PasswordHash;
    }

    /**
     * Validates the given value and sets this objects PasswordHash to the parameter given
     * @param {UUID} value the given value
     */
    setPasswordHash(value) {
        this.#PasswordHash = value;
    }

    /**
     * Returns this object's Active
     * @returns this object's Active
     */
    getActive() {
        return this.#Active;
    }

    /**
     * Validates the given value and sets this objects Active property to the parameter given
     * @param {boolean} value the given value
     */
    setActive(value) {
        this.#Active = value;
    }

    /**
     * Return this object's role
     * @returns this object's role
     */
    getRole() {
        return this.#Role;
    }

    /**
     * Returns this object's property information as a string
     * @returns string of this object's property information
     */
    toString() {
        return `Username: ${this.#Username} || Active: ${this.#Active}`;
    }

    /**
     * Returns this object's property information as a JSON object
     * @returns JSON object of this object's property information
     */
    toJSON() {
        return {
            UserID: this.#UserID,
            Username: this.#Username,
            PasswordHash: this.#PasswordHash,
            Active: this.#Active,
            Role: this.#Role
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

    /**
     * A static factory method to instantiate a new user
     * @param {JSON} json the user information given
     * @returns the user object information
     */
    static fromJSON(json) {
        const user = new User(json.Username, json.PasswordHash, json.Role);
        user.setActive(json.Active !== undefined ? json.Active : true);
        if (json.UserID) {
            user.#UserID = json.UserID;
        }
        return user;
    }
}