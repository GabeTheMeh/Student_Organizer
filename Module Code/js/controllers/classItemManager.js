/**
 * @file classItemManager.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The classItemManager.js controller file for the student organizer single page application.
 */
'use strict';
import { storage } from "../storageHandler.js";
import { ClassItem } from "../models/classItem.js";
const db = new storage();

export class ClassManager {

    /**
     * Handles generating the class list based on the currently logged in user and the classes associated to them
     * @param {UniqueIdentifier} userId The unique identifier to the currently logged in user
     * @returns Nothing, just when the function needs to be existed based on certain conditions in local storage
     */
    renderClassList(userId) {
        try {
            const classes = db.getClassesByUserId(userId);
            const listContainer = document.getElementById('classesListContainer');
            if (!listContainer) return;

            listContainer.innerHTML = '';

            if (classes.length === 0) {
                listContainer.innerHTML = '<li>No classes found. Add a new class to get started!</li>';
                return;
            }

            classes.forEach(classObj => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <strong>${classObj.ClassName}</strong> - ${classObj.ClassStatus}
                    <button type="button" onclick="window.app.classManager.renderClassDetails('${classObj.ClassID}')">View</button>
                    <button type="button" onclick="window.app.classManager.populateClassForm('${classObj.ClassID}')">Edit</button>
                    <button type="button" onclick="window.app.classManager.handleDeleteClass('${classObj.ClassID}')">Delete</button>
                `;
                listContainer.appendChild(li);
            });

        } catch (ex) {
            console.error("Could not get classes. ", ex);
        }
    }

    /**
     * Handles getting a specific Class Object's information and generating it to the html
     * @param {UniqueIdentifier} classId The unique identifier for the selected ClassID
     */
    renderClassDetails(classId) {
        try {
            const classes = db.getData('classes');
            const classObj = classes.find(c => c.ClassID === classId);
            if (classObj) {
                const detailContainer = document.getElementById('classDetailsDisplay');
                if (detailContainer) {
                    detailContainer.innerHTML = `
                        <p><strong>Name:</strong> ${classObj.ClassName}</p>
                        <p><strong>Subject:</strong> ${classObj.ClassSubject}</p>
                        <p><strong>Description:</strong> ${classObj.ClassDescription}</p>
                        <p><strong>Instructor:</strong> ${classObj.Instructor}</p>
                        <p><strong>Start Date:</strong> ${classObj.ClassStart}</p>
                        <p><strong>End Date:</strong> ${classObj.ClassEnd}</p>
                        <p><strong>Status:</strong> ${classObj.ClassStatus}</p>
                    `;
                }
                if (window.app && window.app.navigate) {
                    window.app.navigate('classDetailAndAssignmentListPanel');
                }
                if (window.app && window.app.assignmentManager) {
                    window.app.assignmentManager.renderAssignmentList(classId);
                }
            }
        } catch (ex) {
            console.error("Failed fetching class details. ", ex);
        }
    }

    /**
     * Handles the create function for a new class object
     * @param {Event} event 
     */
    handleCreateClass(event) {
        event.preventDefault();
        try {
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : { id: 'temp-user-id' };
            const userId = currentUser ? currentUser.UserID : 'temp-user-id';
            const name = document.getElementById('classNameInput').value;
            const subject = document.getElementById('classSubjectInput').value;
            const description = document.getElementById('classDescriptionInput').value;
            const instructor = document.getElementById('classInstructorInput').value;
            const start = document.getElementById('classStartDateInput').value;
            const end = document.getElementById('classEndDateInput').value;
            const status = document.getElementById('classStatusSelect').value;

            const classId = db.generateUUID();
            const newClass = new ClassItem(classId, userId, name, subject, description, instructor, start, end, status);

            if (db.createClass(newClass.toJSON())) {
                this.renderClassList(userId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('classListPanel');
                }
                document.getElementById('classForm').reset();
            }
        } catch (ex) {
            alert("Error creating class: " + ex.message);
        }
    }

    /**
     * Handles the update function for an existing class object and updates it with the newly given values by the user
     * @param {Event} event 
     */
    handleUpdateClass(event) {
        event.preventDefault();
        try {
            const classId = document.getElementById('classIdField').value;
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : { id: 'temp-user-id' };
            const userId = currentUser ? currentUser.UserID : 'temp-user-id';
            const name = document.getElementById('classNameInput').value;
            const subject = document.getElementById('classSubjectInput').value;
            const description = document.getElementById('classDescriptionInput').value;
            const instructor = document.getElementById('classInstructorInput').value;
            const start = document.getElementById('classStartDateInput').value;
            const end = document.getElementById('classEndDateInput').value;
            const status = document.getElementById('classStatusSelect').value;

            const updatedClass = new ClassItem(classId, userId, name, subject, description, instructor, start, end, status);

            if (db.updateClass(updatedClass.toJSON())) {
                this.renderClassList(userId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('classListPanel');
                }
                document.getElementById('classForm').reset();
            }

        } catch (ex) {
            alert("Error updating class: " + ex.message);
        }
    }

    /**
     * Handles the delete function in removing the selected class object along with all assignments associated,
     * and the notes associated with those assignments.
     * @param {UniqueIdentifier} classId The unique identifier for the selected class object
     */
    handleDeleteClass(classId) {
        if (confirm("Are you sure you want to delete this class? All assignments will also be deleted.")) {
            db.deleteClass(classId);
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : { id: 'temp-user-id' };
            const userId = currentUser ? currentUser.UserID : 'temp-user-id';
            this.renderClassList(userId);
        }
    }

    /**
     * Handles generating the current class information in the Update Form for a class object in the html
     * @param {UniqueIdentifier} classId The unique identifier for the selected class object
     */
    populateClassForm(classId) {
        const classes = db.getData('classes');
        const classObj = classes.find(c => c.ClassID === classId);
        if (classObj) {
            document.getElementById('classIdField').value = classObj.ClassID;
            document.getElementById('classNameInput').value = classObj.ClassName;
            document.getElementById('classSubjectInput').value = classObj.ClassSubject;
            document.getElementById('classDescriptionInput').value = classObj.ClassDescription;
            document.getElementById('classInstructorInput').value = classObj.Instructor;
            document.getElementById('classStartDateInput').value = classObj.ClassStart;
            document.getElementById('classEndDateInput').value = classObj.ClassEnd;
            document.getElementById('classStatusSelect').value = classObj.ClassStatus;

            if (window.app && window.app.navigate) {
                window.app.navigate('classAddUpdatePanel');
            }
        }
    }
}