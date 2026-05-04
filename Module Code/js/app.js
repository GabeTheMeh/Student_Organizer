/**
 * @file app.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The App.js file for the student organizer single page application.
 */
'use strict';

import { authorize } from "./auth.js";
import { ClassManager } from "./controllers/classItemManager.js";
import { AssignmentManager } from "./controllers/assignmentManager.js";
import { NoteManager } from "./controllers/noteManager.js";
import { Sanitizer } from "./sanitizer.js";
import { User } from "./models/user.js";
import { ClassItem } from "./models/classItem.js";
import { Assignment } from "./models/assignment.js";
import { Note } from "./models/note.js";

const auth = new authorize();
const classManager = new ClassManager();
const assignmentManager = new AssignmentManager();
const noteManager = new NoteManager();
let initialized = false;
const CHECK_INTERVAL = 5000;

window.addEventListener("DOMContentLoaded", initialize);

/**
 * The entry point of the application and initializes the information based
 * on if a currentUser is stored in local storage
 */
function initialize() {
    window.app = new Application();
    window.app.auth = auth;
    window.app.classManager = classManager;
    window.app.assignmentManager = assignmentManager;
    window.app.noteManager = noteManager;

    const originalRenderClassDetails = classManager.renderClassDetails;
    classManager.renderClassDetails = function (classId) {
        window.app.currentClassId = classId;
        originalRenderClassDetails.call(classManager, classId);
    };

    const originalRenderAssignmentDetails = assignmentManager.renderAssignmentDetails;
    assignmentManager.renderAssignmentDetails = function (assignmentId) {
        window.app.currentAssignmentId = assignmentId;
        originalRenderAssignmentDetails.call(assignmentManager, assignmentId);
    };

    const originalRenderNoteDetails = noteManager.renderNoteDetails;
    noteManager.renderNoteDetails = function (noteId) {
        window.app.currentNoteId = noteId;
        originalRenderNoteDetails.call(noteManager, noteId);
    };

    window.app.initializer();
}

class Application {

    /**
     * Initializes the localstorage information and current information
     * in the html based on if there is a current user in local storage, also
     * binds all of the needed button functionality in the html
     */
    initializer() {
        const currentUser = auth.getCurrentUser();

        if (currentUser) {
            const userLabel = document.getElementById('currentUserLabel');
            if (userLabel) {
                userLabel.textContent = `Welcome, ${currentUser.Username}`;
            }

            // Fetch and render the user's classes
            window.app.classManager.renderClassList(currentUser.UserID);

            // Route to Class List panel
            this.navigate('classListPanel');
            // checkSessionTimeout(); // Start inactivity timer later
        } else {
            // Route to Login panel
            this.navigate('loginPanel');
        }

        this.initAuthSession();

        // Bind persistent UI events (like persistent navigation buttons)
        this.bindEvents();
    }

    /**
     * A helper method that updates the current view of the application
     * with hiding the panes that don't match the target panelId
     * and showing the pane that matches
     * @param {string} panelId - The HTML ID of the panel to display
     */
    navigate(panelId) {
        this.hideAllPanels();
        const targetPanel = document.getElementById(panelId);
        if (targetPanel) {
            targetPanel.hidden = false;
            this.refreshNewJoke();
        } else {
            console.error(`Panel with id '${panelId}' not found.`);
        }

        // Handle the main nav bar visibility
        const nav = document.getElementById('mainNavigation');
        const user = auth.getCurrentUser();
        if (nav) {
            nav.hidden = !user;
        }
    }

    /**
     * Helper to set hidden attribute on all main panel containers.
     */
    hideAllPanels() {
        const panels = document.querySelectorAll('.panel');
        panels.forEach(panel => {
            panel.hidden = true;
        });
    }

    /**
     * Checks for existance of buttons and connects
     * all of the buttons in the html with the needed functions
     * to handle fluid functionality
     */
    bindEvents() {
        const logoutBtn = document.getElementById('navLogoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                auth.logout();
                const loginForm = document.getElementById('loginForm');
                if (loginForm) loginForm.reset();
                this.navigate('loginPanel');
            });
        }

        const classNavBtn = document.getElementById('navClassListBtn');
        if (classNavBtn) {
            classNavBtn.addEventListener('click', () => {
                try {
                    var user = auth.getCurrentUser();
                    classManager.renderClassList(user.UserID);
                    this.navigate('classListPanel');
                }
                catch (ex) {
                    console.log("Could not get back to class list")
                }
            });
        }

        // --- Login Panel ---
        const loginSubmitBtn = document.getElementById('loginSubmitBtn');
        if (loginSubmitBtn) {
            loginSubmitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                var usernameInput = document.getElementById("loginUsername");
                var passwordInput = document.getElementById("loginPassword");
                var username = usernameInput.value;
                var password = passwordInput.value;
                usernameInput.value = "";
                passwordInput.value = "";
                try {
                    if (auth.login(username, password)) {
                        var user = auth.getCurrentUser();
                        classManager.renderClassList(user.UserID)
                        this.navigate('classListPanel');
                    }
                    else {
                        alert("Invalid Credentials, Please try again...")
                    }
                }
                catch (ex) {
                    console.log("Error Trying to log in user ", ex)
                }
            });
        }

        const goToCreateAccountBtn = document.getElementById('goToCreateAccountBtn');
        if (goToCreateAccountBtn) {
            goToCreateAccountBtn.addEventListener('click', () => {
                const createAccountForm = document.getElementById('createAccountForm');
                if (createAccountForm) createAccountForm.reset();
                this.navigate('createAccountPanel');
            });
        }

        const goToResetPasswordBtn = document.getElementById('goToResetPasswordBtn');
        if (goToResetPasswordBtn) {
            goToResetPasswordBtn.addEventListener('click', () => {
                const resetPasswordForm = document.getElementById('resetPasswordForm');
                if (resetPasswordForm) resetPasswordForm.reset();
                this.navigate('passwordResetPanel');
            });
        }

        // --- Create Account Panel ---
        const form = document.getElementById('createAccountForm');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();

                console.log("inside createAccount submit");

                if (!form.checkValidity()) {
                    form.reportValidity();
                    return;
                }

                const username = document.getElementById('createUsername').value;
                const password = document.getElementById('createPassword').value;
                const confirmpassword = document.getElementById('confirmPassword').value;
                const role = document.getElementById('accountRole').value;

                if (password !== confirmpassword) {
                    alert("Passwords do not match");
                    return;
                }

                try {
                    let user = new User(username, password, role);

                    if (!auth.createAccount(user)) {
                        alert("Username already in use...");
                        return;
                    }

                    if (auth.login(username, password)) {
                        user = auth.getCurrentUser();
                        classManager.renderClassList(user.UserID);
                        this.navigate('classListPanel');
                    } else {
                        alert("Could Not Log in to newly created account");
                    }

                } catch (ex) {
                    console.error("Account creation error:", ex);
                }
            });
        }

        const createAccountCancelBtn = document.querySelector('#createAccountPanel .cancelBtn');
        if (createAccountCancelBtn) {
            createAccountCancelBtn.addEventListener('click', () => {
                const createAccountForm = document.getElementById('createAccountForm');
                if (createAccountForm) createAccountForm.reset();
                this.navigate('loginPanel');
            });
        }

        // --- Password Reset Panel ---
        const resetPasswordForm = document.getElementById('resetPasswordForm');
        if (resetPasswordForm) {
            const submitBtn = resetPasswordForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    try {
                        var user = auth.getCurrentUser();
                        const oldPassword = document.getElementById('oldPassword').value;
                        const newPassword = document.getElementById('newPassword').value;
                        const confirmNewPassword = document.getElementById('confirmNewPassword').value;
                        console.log(user);
                        auth.resetPassword(user.Username, oldPassword, newPassword, confirmNewPassword);
                        user = auth.getCurrentUser();
                        if (user) {
                            classManager.renderClassList(user.UserID)
                            this.navigate('classListPanel');
                        }
                        else {
                            alert("Could Not Create Account...")
                        }
                    }
                    catch (ex) {
                        console.log("Error trying to reset password", ex)
                    }
                });
            }
        }

        const resetPasswordCancelBtn = document.querySelector('#passwordResetPanel .cancelBtn');
        if (resetPasswordCancelBtn) {
            resetPasswordCancelBtn.addEventListener('click', () => {
                const resetPasswordForm = document.getElementById('resetPasswordForm');
                if (resetPasswordForm) resetPasswordForm.reset();
                var user = auth.getCurrentUser();
                if (user) {
                    classManager.renderClassList(user.UserID);
                    this.navigate('classListPanel');
                }
                else {
                    alert("Could Not Reset Password");
                    this.navigate('loginPanel');
                }
            });
        }

        // --- Class List Panel ---
        const addClassBtn = document.getElementById('addClassBtn');
        if (addClassBtn) {
            addClassBtn.addEventListener('click', () => {
                document.getElementById('classIdField').value = '';
                document.getElementById('classForm').reset();
                this.navigate('classAddUpdatePanel');
            });
        }

        // --- Class Add/Update Panel ---
        const classForm = document.getElementById('classForm');
        if (classForm) {
            classForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const start = new Date(document.getElementById("classStartDateInput").value);
                const end = new Date(document.getElementById("classEndDateInput").value);

                if (start && end && end < start) {
                    alert("End date cannot be before start date.");
                    return;
                }

                if (document.getElementById('classIdField').value) {
                    classManager.handleUpdateClass(e);
                } else {
                    classManager.handleCreateClass(e);
                }
            });
        }

        const classCancelBtn = document.querySelector('#classAddUpdatePanel .cancelBtn');
        if (classCancelBtn) {
            classCancelBtn.addEventListener('click', () => {
                this.navigate('classListPanel')
            });
        }

        // --- Class Detail & Assignment List Panel ---
        const addAssignmentBtn = document.getElementById('addAssignmentBtn');
        if (addAssignmentBtn) {
            addAssignmentBtn.addEventListener('click', () => {
                document.getElementById('assignmentIdField').value = '';
                document.getElementById('assignmentForm').reset();
                this.navigate('assignmentAddUpdatePanel');
            });
        }

        const classDetailBackBtn = document.querySelector('#classDetailAndAssignmentListPanel .backBtn');
        if (classDetailBackBtn) {
            classDetailBackBtn.addEventListener('click', () => {
                this.navigate('classListPanel');
            });
        }

        // --- Assignment Add/Update Panel ---
        const assignmentForm = document.getElementById('assignmentForm');
        if (assignmentForm) {
            assignmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const currentClassId = window.app.currentClassId;
                if (!currentClassId) return alert("Error: No class selected.");

                if (document.getElementById('assignmentIdField').value) {
                    assignmentManager.handleUpdateAssignment(e, currentClassId);
                } else {
                    assignmentManager.handleCreateAssignment(e, currentClassId);
                }
            });
        }

        const assignmentCancelBtn = document.querySelector('#assignmentAddUpdatePanel .cancelBtn');
        if (assignmentCancelBtn) {
            assignmentCancelBtn.addEventListener('click', () => {
                this.navigate('classDetailAndAssignmentListPanel')
            });
        }

        // --- Assignment Detail & Note List Panel ---
        const addNoteBtn = document.getElementById('addNoteBtn');
        if (addNoteBtn) {
            addNoteBtn.addEventListener('click', () => {
                document.getElementById('noteIdField').value = '';
                document.getElementById('noteForm').reset();
                this.navigate('noteAddUpdatePanel');
            });
        }

        const assignmentDetailBackBtn = document.querySelector('#assignmentDetailAndNoteListPanel .backBtn');
        if (assignmentDetailBackBtn) {
            assignmentDetailBackBtn.addEventListener('click', () => {
                this.navigate('classDetailAndAssignmentListPanel');
            });
        }

        // --- Note Add/Update Panel ---
        const noteForm = document.getElementById('noteForm');
        if (noteForm) {
            noteForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const currentAssignmentId = window.app.currentAssignmentId;
                const currentClassId = window.app.currentClassId;

                if (document.getElementById('noteIdField').value) {
                    noteManager.handleUpdateNote(e, currentAssignmentId, currentClassId);
                } else {
                    noteManager.handleCreateNote(e, currentAssignmentId, currentClassId);
                }
            });
        }

        const noteCancelBtn = document.querySelector('#noteAddUpdatePanel .cancelBtn');
        if (noteCancelBtn) {
            noteCancelBtn.addEventListener('click', () => {
                this.navigate('assignmentDetailAndNoteListPanel')
            });
        }

        // --- Note Detail Panel ---
        const NoteDetailUpdate = document.getElementById('NoteDetailUpdate');
        if (NoteDetailUpdate) {
            NoteDetailUpdate.addEventListener('click', () => {
                if (window.app.currentNoteId) {
                    noteManager.populateNoteForm(window.app.currentNoteId);
                }
            });
        }

        const NoteDetailDelete = document.getElementById('NoteDetailDelete');
        if (NoteDetailDelete) {
            NoteDetailDelete.addEventListener('click', () => {
                if (window.app.currentNoteId) {
                    noteManager.handleDeleteNote(window.app.currentNoteId, window.app.currentAssignmentId);
                    this.navigate('assignmentDetailAndNoteListPanel')
                }
            });
        }

        const noteDetailBackBtn = document.querySelector('#noteDetailPanel .backBtn');
        if (noteDetailBackBtn) {
            noteDetailBackBtn.addEventListener('click', () => {
                this.navigate('assignmentDetailAndNoteListPanel')
            });
        }

    }

    /**
     * Handles the Api Text With generating a new joke and replacing the 
     * current jokeh3 text with a new one
     */
    refreshNewJoke(){
        let jokeh3 = document.getElementById("JokeOfTheDay");
        let url = `https://icanhazdadjoke.com/`;
        jokeh3.innerText = "";


        fetch("https://icanhazdadjoke.com/", {
            headers: {
              "Accept": "application/json"
            }
        })
        .then(response => response.json())
        .then(data => {
            jokeh3.innerText = data.joke;
        })
    }

    /**
     * Handles the event listener for refreshing the session anytime the user interacts with the
     * web application
     * @returns Nothing if initialized is true, otherwise continues with teh function
     */
    initAuthSession() {
        if (initialized) return;
        initialized = true;

        ['click', 'keydown', 'mousemove'].forEach(evt => {
            document.addEventListener(evt, () => auth.refreshSession());
        });

        setInterval(() => {
            var result = auth.checkSessionTimeout();
            if(result == true){
                this.navigate("loginPanel")
            }
        }, CHECK_INTERVAL);
    }
}