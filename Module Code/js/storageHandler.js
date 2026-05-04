/**
 * @file storage.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The storage js file that handles the crud functions and saving along of
 * the changes made to the different objects to the local storage.
 */
'use strict';

export class storage {

    /**
     * Creates a new unique identifier
     * @returns the newly created unique identifier
     */
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    /**
     * Saves the given data to a specific localstorage memory location
     * @param {string} key The name of the localstorage memory location the data will be stored in
     * @param {Object} data Contains the data that will be stored in 
     *          the specified localstorage based on the key
     * @returns boolean of the procedure result
     */
    saveData(key, data) {
        try {
            const stringifiedData = JSON.stringify(data);
            localStorage.setItem(key, stringifiedData);
            return true;
        } catch (error) {
            console.error(`Error saving data for key ${key}:`, error);
            return false;
        }
    }

    /**
     * Grabs a specific data object from the data storage based on the given key
     * @param {string} key 
     * @returns the object of the data stored in the local storage memory location of the key location
     */
    getData(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Error retrieving data for key ${key}:`, error);
            return [];
        }
    }

    /**
     * Takes the user object and stores it along with the rest of the user objects already stored
     * @param {Object} userObject 
     * @returns the boolean of the procedure result
     */
    createUser(userObject) {
        const users = this.getData('users');
        users.push(userObject);
        return this.saveData('users', users);
    }

    /**
     * Updates an existing user object in the localstorage to the given user obj
     * @returns the boolean of the procedure result
     */
    updateUser(updatedUserObject) {
        const users = this.getData('users');
        const index = users.findIndex(u => u.UserID == updatedUserObject.UserID);
        if (index != -1) {
            users[index] = updatedUserObject;
            return this.saveData('users', users);
        }
        return false;
    }

    /**
     * Searches and gets a specific User Object based on the given Unique Identifier
     * @param {string} userId The identification number of the user
     * @returns The user object or null based on the search condition
     */
    getUserById(userId) {
        const users = this.getData('users');
        return users.find(u => u.UserID === userId) || null;
    }

    /**
     * Handles saving a new copy of the class list including the new object and replacing the one in local storage with it
     * @param {Object} classObject The given Class Object
     * @returns A boolean on the result of the saveData function
     */
    createClass(classObject) {
        const classes = this.getData('classes');
        classes.push(classObject);
        return this.saveData('classes', classes);
    }

    /**
     * Handles saving a new copy of the class list with the selected class object with new information given by the parameter
     * @param {Object} updatedClassObject The given class Object
     * @returns A boolean on the result of the saveData Function or if the condition failed to find the specific class id
     */
    updateClass(updatedClassObject) {
        const classes = this.getData('classes');
        const index = classes.findIndex(u => u.ClassID == updatedClassObject.ClassID);
        if (index != -1) {
            classes[index] = updatedClassObject;
            return this.saveData('classes', classes)
        }
        return false;
    }

    /**
     * Handles saving a new copy of the class list without the class object with the given class id along with
     * deleting all of the assignments associated with that class and the notes associated with those assignments
     * @param {UniqueIdentifier} classId 
     * @returns 
     */
    deleteClass(classId) {
        let classes = this.getData('classes');
        classes = classes.filter(c => c.ClassID != classId);
        this.cascadeDeleteAssignmentsByClassId(classId);
        return this.saveData('classes', classes);
    }

    /**
     * Gets all of the class objects that match the given userId with their userId property
     * @param {UniqueIdentifier} userId The unique identifier for the user the classes may be associated with
     * @returns A list of all of the classes that are associated with the user
     */
    getClassesByUserId(userId) {
        const classes = this.getData('classes');
        return classes.filter(c => c.UserID == userId);
    }

    /**
     * Handles saving a new copy of the assignment list including the given assignment object
     * @param {Object} assignmentObject The given assignment object given by the user from the form
     * @returns The boolean result of the saveData function
     */
    createAssignment(assignmentObject) {
        const assignments = this.getData('assignments');
        assignments.push(assignmentObject);
        return this.saveData('assignments', assignments);
    }

    /**
     * Handles saving a new copy of the assignment list with the selected assignment list with new information given by the user
     * @param {Object} updatedAssignmentObject The given assignment object given by the user to replace an existing assignment object
     * @returns The boolean result of the saveData function
     */
    updateAssignment(updatedAssignmentObject) {
        const assignments = this.getData('assignments');
        const index = assignments.findIndex(a => a.AssignmentID == updatedAssignmentObject.AssignmentID);
        if (index != -1) {
            assignments[index] = updatedAssignmentObject;
            return this.saveData('assignments', assignments);
        }
        return false;
    }

    /**
     * Handles saving a new copy of the assignment list without the assignment object with the given assignment id
     * @param {UniqueIdentifier} assignmentId 
     * @returns The boolean result of the saveData function
     */
    deleteAssignment(assignmentId) {
        let assignments = this.getData('assignments');
        assignments = assignments.filter(c => c.AssignmentID != assignmentId);
        this.cascadeDeleteNotesByAssignmentId(assignmentId);
        return this.saveData('assignments', assignments)
    }

    /**
     * Gets all of the assignment objects associated with the class id based on matching class id property for the assignment
     * object with the given parameter
     * @param {UniqueIdentifier} classId The unique identifier for the class id the assignments might be associated with
     * @returns A list of all of the assignments associated with the class based on matched
     */
    getAssignmentByClassId(classId) {
        const assignments = this.getData('assignments');
        return assignments.filter(c => c.ClassID == classId)
    }

    /**
     * Handles saving a new copy of the note objects including the newly given note by the user
     * @param {Object} noteObject The given note object given by the user from the form
     * @returns The boolean result of the saveData Function
     */
    createNote(noteObject) {
        const notes = this.getData('notes');
        notes.push(noteObject);
        return this.saveData('notes', notes);
    }

    /**
     * Handles saving a new copy of the note list with the matching NoteID object with new information instead
     * @param {Object} updatedNoteObject The given note object given by the user to replace an existing note object in local storage
     * @returns The boolean result of the saveData function
     */
    updateNote(updatedNoteObject) {
        const notes = this.getData('notes');
        const index = notes.findIndex(n => n.NoteID == updatedNoteObject.NoteID);
        if (index != -1) {
            notes[index] = updatedNoteObject;
            return this.saveData('notes', notes)
        }
        return false;
    }

    /**
     * Handles saving a new copy of the note list without the note object with the matching noteId parameter
     * @param {UniqueIdentifier} noteId The unique identifier for the note object to be deleted
     * @returns The boolean result of the saveData function 
     */
    deleteNote(noteId) {
        let notes = this.getData('notes');
        notes = notes.filter(n => n.NoteID != noteId);
        return this.saveData('notes', notes)
    }

    /**
     * Gets all of the notes objects associated with the assignment object based on matching assignment id property with the parameter
     * @param {UniqueIdentifier} assignmentId The unique identifier for the assignment id the notes may be associated with
     * @returns A list of all of the note objects with matching assignment id property with the given parameter
     */
    getNotesByAssignmentId(assignmentId) {
        const notes = this.getData('notes');
        return notes.filter(n => n.AssignmentID == assignmentId)
    }

    /**
     * Handles deleting all fo the note objects first for all of the assignments associated with the class first,
     * then does the same for all of the assignments associated with the class
     * @param {UniqueIdentifier} classId The unique identifier for the class object for all of the assignment objects
     * associated with to be deleted
     */
    cascadeDeleteAssignmentsByClassId(classId) {
        const assignments = this.getData('assignments');
        const assignmentsToDelete = assignments.filter(a => a.ClassID == classId);
        assignmentsToDelete.forEach(assignment => {
            this.cascadeDeleteNotesByAssignmentId(assignment.AssignmentID);
        });
        const remainingAssignments = assignments.filter(a => a.ClassID != classId);
        this.saveData('assignments', remainingAssignments);
    }

    /**
     * Handles deleting all of the note objects associated with the assignment object based on matching assignment Id property
     * with the given parameter
     * @param {UniqueIdentifier} assignmentID The unique identifier for the assignment object for all of the note objects
     * associated with to be deleted
     */
    cascadeDeleteNotesByAssignmentId(assignmentID) {
        let notes = this.getData('notes');
        notes = notes.filter(n => n.AssignmentID != assignmentID);
        this.saveData('notes', notes);
    }

    /**
     * Handles changing the active property of a user object to false instead of true
     * @param {UniqueIdentifier} userId The unique identifier for the user to be deactivated
     * @returns The result of the saveData function
     */
    deactivateUser(userId) {
        const users = this.getData('users');
        const user = users.find(u => u.UserID == userId);
        if (user) {
            user.Active = false;
            this.saveData('users', users);
            return true;
        }
        return false;
    }
}