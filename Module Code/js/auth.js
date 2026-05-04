/**
 * @file auth.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The authroization handler for account functionality
 */
'use strict';

import { storage } from './storageHandler.js';
import { User } from '../js/models/user.js';

const db = new storage();

const SESSION_KEY = 'currentUserSession';
const TIMEOUT_MS = 60000;
const CHECK_INTERVAL = 5000;



export class authorize {

    /**
     * Handles user authentication and returns the result if authentication is value.
     * If successful, it saves that user as the current user for local storage ease of user with
     * automatically logging them in if still logged in when application closed and pulling
     * their information again when they open the applciation again.
     * @param {string} username The given username string by the user for authentication
     * @param {string} password The given password string by the user for authentication to be hashed
     * @returns Boolean on result of a success/failure authenticcation attempt
     */
    login(username, password) {
        const users = db.getData('users');

        const hashed = this.hashPassword(password);

        const found = users.find(u =>
            u.Username === username &&
            u.PasswordHash === hashed
        );
        if (found && !found.Active) {
            console.log("Account is not active");
            return false;
        }

        if (!found) return false;
        const userLabel = document.getElementById('currentUserLabel');
            if (userLabel) {
                userLabel.textContent = `Welcome, ${found.Username}`;
            }

        this.currentUser = User.fromJSON(found);

        const session = {
            UserID: found.UserID,
            Username: found.Username,
            Role: found.Role,
            timestamp: Date.now()
        };
        db.saveData(SESSION_KEY, session);
        return true;
    }

    /**
     * Handles changing the currentUser object in local Storage to null
     * @returns boolean based on the result of the saveData function and if there is an error
     */
    logout() {
        try {
            db.saveData(SESSION_KEY, null);
            return true;
        } catch (ex) {
            console.error(`Error logging out: ${ex}`);
            return false;
        }
    }

    /**
     * Handles creating a new account and pushing it to the users list in local storage,
     * also ensures that username doesn't already exist in local storage
     * @param {Object} userObject The new User Object given by the user
     * @returns The boolean result based on success of creating a new account
     */
    createAccount(userObject) {
        try {
            const users = db.getData('users') || [];

            const exists = users.find(u => u.Username === userObject.getUsername?.() || u.Username === userObject.Username);

            if (exists) {
                return false;
            }

            const newUser = {
                UserID: db.generateUUID(),
                Username: userObject.getUsername ? userObject.getUsername() : userObject.Username,
                PasswordHash: this.hashPassword(userObject.getPasswordHash?.() || userObject.PasswordHash),
                Active: true,
                Role: userObject.getRole ? userObject.getRole() : userObject.Role
            };

            users.push(newUser);

            return db.saveData('users', users);
        }
        catch (ex) {
            console.error(`Error creating account: ${ex}`);
            return false;
        }
    }

    /**
     * Handles deleting (Deactivating) a user account for no longer being able to access their account
     * @param {string} username The username string of the user that may be getting deactivated
     * @param {string} password The password string given by the user for confirmation of their identity
     * @param {string} confirmPassword The confirm password string to ensure the user is sure of the deactivation
     * @returns The boolean result of the deactivateUser function
     */
    deleteAccount(username, password, confirmPassword) {
        if (password !== confirmPassword) {
            return false;
        }
        const users = db.getData('users');
        const user = users.find(u => u.Username == username && u.PasswordHash == this.hashPassword(password));
        if (user) {
            db.deactivateUser(user.UserID);
            return true;
        }
        return false;
    }

    /**
     * Handles changing the password of an existing user in the local storage
     * @param {string} username the username string of the user that wishes to change their password
     * @param {string} oldPassword the old password string for the user for confirmation purposes
     * @param {string} newPassword the new password string to replace the existing password associated with the user account
     * @param {string} confirmPassword the confirmation password string to ensure the user wants to proceed with a matching copy
     * @returns The boolean result of the updateUser function
     */
    resetPassword(username, oldPassword, newPassword, confirmPassword) {
        if (newPassword !== confirmPassword) {
            return false;
        }

        const users = db.getData('users');
        const user = users.find(u =>
            u.Username == username &&
            u.PasswordHash == this.hashPassword(oldPassword)
        );

        if (user) {
            user.PasswordHash = this.hashPassword(newPassword);
            db.updateUser(user);
            return true;
        }

        return false;
    }

    /**
     * Handles creating an association for two users
     * @param {UniqueIdentifier} studentId The unique identifier for the user object for the student role userentId 
     * @param {UniqueIdentifier} parentId The unique identifier for the user object for the parent role user
     * @returns The boolean result of the updateUser function
     */
    associateParent(studentId, parentId) {
        try {
            const users = db.getData('users');
            const student = users.find(u => u.UserID == studentId);
            const parent = users.find(u => u.UserID == parentId);
            if (student && parent) {
                student.ParentID = parentId;
                db.updateUser(student);
                return true;
            }
            return false;
        }
        catch (ex) {
            console.error(`Error associating parent: ${ex}`);
            return false;
        }
    }

    /**
     * Handles removing an association from two users
     * @param {UniqueIdentifier} studentId The unique identifier for the user object for the student role user
     * @param {UniqueIdentifier} parentId The unique identifier for the user object for the parent role user
     * @returns The boolean result of the updateUser function
     */
    disassociateParent(studentId, parentId) {
        try {
            const users = db.getData('users');
            const student = users.find(u => u.UserID == studentId);
            const parent = users.find(u => u.UserID == parentId);
            if (student && parent) {
                student.ParentID = null;
                db.updateUser(student);
                return true;
            }
            return false;
        }
        catch (ex) {
            console.error(`Error disassociating parent: ${ex}`);
            return false;
        }
    }

    /**
     * Hashes the parameter and returns it
     * @param {string} password The string given by the user to be hashed
     * @returns The hashed password
     */
    hashPassword(password) {
        return btoa(password);
    }

    /**
     * Retrieves the currentUser object from the local storage
     * @returns The currentUser Object
     */
    getCurrentUser(){
        return db.getData(SESSION_KEY);
    }

    /**
     * Checks if the current timestamp compared to Date.now is greater
     * than 60000 milliseconds. If yes log the user out automatically and if no, then return false;
     * @returns Boolean based on the result if the user hasn't been active for a certain amount of time.
     */
    checkSessionTimeout() {
        const session = db.getData(SESSION_KEY);
        if (!session) return false;

        const currentTime = Date.now();
        const timeSinceLastActivity = currentTime - session.timestamp;

        if (timeSinceLastActivity > TIMEOUT_MS) {
            this.logout();
            return true;
        }

        return false;
    }

    /**
     * Updates the session timestamp with the current datetime
     */
    refreshSession() {
        const session = db.getData(SESSION_KEY);
        if (session) {
            session.timestamp = Date.now();
            db.saveData(SESSION_KEY, session);
        }
    }
}