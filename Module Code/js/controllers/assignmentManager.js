/**
 * @file assignmentManager.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The assignmentManager.js controller file for the student organizer single page application.
 */
'use strict';


import { storage } from "../storageHandler.js";
import { Assignment } from "../models/assignment.js";
const db = new storage();

export class AssignmentManager {

    /**
     * Gets all of the assignments associated with a specific class object based on the ClassID
     * @param {UniqueIdentifier} classId The unique identification  of the associated class
     * @returns Nothing, just when the function needs to be existed based on certain conditions in local storage
     */
    renderAssignmentList(classId) {
        try {
            const assignments = db.getAssignmentByClassId(classId);
            const listContainer = document.getElementById('assignmentListContainer');
            if (!listContainer) return;

            listContainer.innerHTML = '';

            if (assignments.length === 0) {
                listContainer.innerHTML = '<li>No assignments found for this class.</li>';
                return;
            }

            assignments.forEach(assign => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <strong>${assign.AssignmentName}</strong> - Due: ${assign.DueDate} (${assign.Status})
                    <button type="button" onclick="window.app.assignmentManager.renderAssignmentDetails('${assign.AssignmentID}')">View</button>
                    <button type="button" onclick="window.app.assignmentManager.populateAssignmentForm('${assign.AssignmentID}')">Edit</button>
                    <button type="button" onclick="window.app.assignmentManager.handleDeleteAssignment('${assign.AssignmentID}', '${classId}')">Delete</button>
                `;
                listContainer.appendChild(li);
            });
        } catch (ex) {
            console.error("Could not get assignments. ", ex);
        }
    }

    /**
     * Gets a specific assignment object's information
     * @param {UniqueIdentifier} assignmentId The unique identifier of the assignment object
     */
    renderAssignmentDetails(assignmentId) {
        try {
            const assignments = db.getData('assignments');
            const assignObj = assignments.find(a => a.AssignmentID === assignmentId);
            if (assignObj) {
                const detailContainer = document.getElementById('assignmentDetailsDisplay');
                if (detailContainer) {
                    detailContainer.innerHTML = `
                        <p><strong>Name:</strong> ${assignObj.AssignmentName}</p>
                        <p><strong>Description:</strong> ${assignObj.AssignmentInfo}</p>
                        <p><strong>Due Date:</strong> ${assignObj.DueDate}</p>
                        <p><strong>Status:</strong> ${assignObj.Status}</p>
                    `;
                }
                if (window.app && window.app.navigate) {
                    window.app.navigate('assignmentDetailAndNoteListPanel');
                }
                if (window.app && window.app.noteManager) {
                    window.app.noteManager.renderNoteList(assignmentId);
                }
            }
        } catch (ex) {
            console.error("Failed fetching assignment details. ", ex);
        }
    }

    /**
     * Handles the Create Assignment event in generating the given values into the assignment local storage
     * @param {Event} event The Add button click event on a specific class object
     * @param {UniqueIdentifier} currentClassId The unique identifier for the currently selected Class Object
     */
    handleCreateAssignment(event, currentClassId) {
        event.preventDefault();
        try {
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : null;
            const userId = currentUser ? (currentUser.UserID) : 'temp-user-id';
            const name = document.getElementById('assignmentNameInput').value;
            const due = document.getElementById('assignmentDueDateInput').value;
            const info = document.getElementById('assignmentDescriptionInput').value;
            const status = document.getElementById('assignmentStatusSelect').value;

            const assignmentId = db.generateUUID();
            const newAssignment = new Assignment(assignmentId, currentClassId, userId, name, info, due, status);

            if (db.createAssignment(newAssignment.toJSON())) {
                this.renderAssignmentList(currentClassId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('classDetailAndAssignmentListPanel');
                }
                document.getElementById('assignmentForm').reset();
            }
        } catch (ex) {
            alert("Error creating assignment: " + ex.message);
        }
    }


    /**
     * Handles updating assignments in updating existing local storage data to newly provided values given by the user
     * @param {Event} event The update button click event on the specific assignment record
     * @param {UniqueIdentifier} currentClassId The unique identifier for the currently selected class object
     */
    handleUpdateAssignment(event, currentClassId) {
        event.preventDefault();
        try {
            const assignmentId = document.getElementById('assignmentIdField').value;
            const currentUser = window.app.auth ? window.app.auth.getCurrentUser() : null;
            const userId = currentUser ? (currentUser.UserID) : 'temp-user-id';
            const name = document.getElementById('assignmentNameInput').value;
            const due = document.getElementById('assignmentDueDateInput').value;
            const info = document.getElementById('assignmentDescriptionInput').value;
            const status = document.getElementById('assignmentStatusSelect').value;

            const updatedAssignment = new Assignment(assignmentId, currentClassId, userId, name, info, due, status);

            if (db.updateAssignment(updatedAssignment.toJSON())) {
                this.renderAssignmentList(currentClassId);
                if (window.app && window.app.navigate) {
                    window.app.navigate('classDetailAndAssignmentListPanel');
                }
                document.getElementById('assignmentForm').reset();
            }
        } catch (ex) {
            alert("Error updating assignment: " + ex.message);
        }
    }

    /**
     * Handles deleting an assignmet existing in local storage and all notes associated with it
     * @param {UniqueIdentifier} assignmentId The unique identifier to the selected assignment object
     * @param {UniqueIdentifier} currentClassId The unique identifier to the associated class to the assignment object
     */
    handleDeleteAssignment(assignmentId, currentClassId) {
        if (confirm("Are you sure you want to delete this assignment?")) {
            db.deleteAssignment(assignmentId);
            this.renderAssignmentList(currentClassId);
        }
    }

    /**
     * Handles generating the existing values into the update form for assignments in the html
     * @param {UniqueIdentifier} assignmentId The unique identifier to the selected assignment object
     */
    populateAssignmentForm(assignmentId) {
        const assignments = db.getData('assignments');
        const assignObj = assignments.find(a => a.AssignmentID === assignmentId);
        if (assignObj) {
            document.getElementById('assignmentIdField').value = assignObj.AssignmentID;
            document.getElementById('assignmentNameInput').value = assignObj.AssignmentName;
            document.getElementById('assignmentDueDateInput').value = assignObj.DueDate;
            document.getElementById('assignmentDescriptionInput').value = assignObj.AssignmentInfo;
            document.getElementById('assignmentStatusSelect').value = assignObj.Status;

            if (window.app && window.app.navigate) {
                window.app.navigate('assignmentAddUpdatePanel');
            }
        }
    }
}