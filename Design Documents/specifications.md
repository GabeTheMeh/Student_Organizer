# Users
- Student User
- Parent User

# Tasks
- Login/Logout (All Users)
- Create Account (All Users, specify role for account creation and if parent what user(s) are associated)
- Delete Account (All Users)
- Reset Password (All Users)
- View All Classes of User that Logs in (Both Parent and Student point of view)
- Add Class (Student User)
- Update Class (Student User)
- Delete Class (Student User)
- View Class Details (Into Assignments, Both Parent and Student point of view)
- View Assignments for class (Both Parent and Student point of view)
- Add Assignment (Student User)
- Update Assignment (Student User)
- Delete Assignment (Student User)
- View Assignment Details (Both Parent and Student point of view)
- View Notes for Assignment (Both Parent and Student point of view)
- Add Note (Student User)
- Update Note (Student User)
- Delete Note (Student User)
- View Note Details (Both Parent and Student point of view)
- Associate Parent to Student User
- Disassociate Parent from Student User

# Student Organizer Web Application
The student organizer will be a web application where users can create accounts and log in to the application in 
order to organize their classes, assignments for class, and notes for those assignments. Parents of the user will be 
able to view their classes and assignment information by having both their own authentication and the student user’s 
username. The parent will not be able to modify any of the information made by the student user, only view the information.

## Functional Requirements
1. **Login** - Authentication to provide proof of who the user is and what database information to grab
   - Must be on the login panel and provide valid authentication to the application to enter the application
   - **Fields Include:** Username and Password (To be encrypted to Password Hash)
2. **Logout** - Exit authentication back to the login page
   - Must be logged in and not in an add/update function to log out and go back to login panel.
   - **Fields Include:** None
3. **Create Account** - Making a new account to one of the specified roles for role specific features
   - Must be on the login panel and click "Create Account" along with entering valid inputs into the fields
   - **Fields Include:** Username, Password, and Confirm Password (Passwords to be encrypted to Password Hash)
4. **Delete Account** - Deactivates a user from the system to make the account inactive
   - Must be logged in and not in an add/update function to delete your account and provide confirmation inputs to proceed
   - **Fields Include:** Username, Password, and Confirm Password (Passwords to be encrypted to Confirm Deletion)
5. **Reset Password** - Update the password hash from an old one to a newly set one
   - Must be logged in and not in an add/update function to reset your password and provide valid inputs to reset it
   - **Fields Include:** Old Password, New Password, Retyped New Password
6. **View All Classes of User that Logs in** - When logging in, the user gets all of the classes created and associated to their account
   - Must be logged in to view classes. Parent users will be viewing the classes the student account the logged in user is associated 
		with but not be able to modify any of the information
   - **Fields Include:** None for Student User, UserID for the Parent User
7. **Add Class** - Create a new class entity associated with the account 
   - Must be logged in and have the student role associated with their account
   - **Fields Include:** UserID, ClassName, Instructor, ClassStart, ClassEnd, and Status
8. **Update Class** - Edits information with an existing class entity that's associated with the logged in user's account
   - Must be logged in and have the student role associated with their account along with a class entity already existing and associated to the user's account
   - **Fields Include:** UserID, ClassID, OldClassName, OldInstructor, OldClassStart, OldClassEnd, OldStatus, NewClassName, NewInstructor, NewClassStart, NewClassEnd, NewStatus
9. **Delete Class** - Removes a class entity with all of the assignments and notes associated with the class
   - Must be logged in and have the student role associated with their account along with a class entity already existing and associated to the user's account
   - **Fields Include:** UserID, ClassID
10. **View Class Details** - View more details on the class
    - Must be logged in along with a class entity already existing and associated to the user's account
    - **Fields Include:** ClassID
11. **View Assignments for Class** - View the assignments associated with the class
    - Must be logged in along with a class entity already existing and associated to the user's account
    - **Fields Include:** ClassID
12. **Add Assignment** - Add a new assignment to the class currently being viewed by the user
    - Must be logged in and have the student role associated with their account along with a class entity already existing and associated to the user's account
    - **Fields Include:** ClassID, AssignmentName, AssignmentInfo, DueDate, Status
13. **Update Assignment** - Update an assignment's information that is associated with a specific class
    - Must be logged in and have the student role associated with their account along with a class and assignment entities already existing and associated to the user's account
    - **Fields Include:** ClassID, AssignmentID, OldAssignmentName, OldAssignmentInfo, OldDueDate, OldStatus, NewAssignmentName, NewAssignmentInfo, NewDueDate, NewStatus
14. **Delete Assignment** - Remove an assignment from the system along with all of the notes associated
    - Must be logged in and have the student role associated with their account along with a class and assignment entities already existing and associated to the user's account
    - **Fields Include:** ClassID, AssignmentID
15. **View Assignment Details** - View a specific assignments information bringing it to the info and note list page
    - Must be logged in along with a class and assignment entities already existing and associated to the user's account
    - **Fields Include:** AssignmentID
16. **View Notes for Assignment** - Gets all of the notes that are associated with the assignment
    - Must be logged in along with a class and assignment entities already existing and associated to the user's account
    - **Fields Include:** AssignmentID
17. **Add Note** - Adds a new note entity that will be associated with the selected assignment
    - Must be logged in with the student role associated with the account along with a class and assignment entities already existing and asssociated to the user's account
    - **Fields Include:** AssignmentID, NoteName, NoteDescription
18. **Update Note** - Updates an already existing note entity associated with an assignment
    - Must be logged in with the student role associated with the account along with a class, assignment, and note entities already existing and associated to the user's account
    - **Fields Include:** AssignmentID, NoteID, OldNoteName, OldNoteDescription, NewNoteName, NewNoteDescription
19. **Delete Note** - Removes an existing note entity associated with an assignment
    - Must be logged in with the student role associated with the account along with a class, assignment, and note entities already existing and associated to the user's account
    - **Fields Include:** AssignmentID, NoteID
20. **View Note Details** - View the details of a specific note associated with an assignment
    - Must be logged in with the student role associated with the account along with a class, assignment, and note entities already existing and associated to the user's account
    - **Fields Include:** NoteID
21. **Associate Parent to Student User** - Creates an association between a parent role user and a student role user
    - Two accounts with opposing roles must exist
    - **Fields Include:** UserID (Student User), UserID (Parent User)
22. **Disassociate Parent from Student User** - Removes an association between a parent role user and a student role user
    - Two accounts with opposing roles must exist along with an association between the two already existing
    - **Fields Include:** UserID (Student User), UserID (Parent User)

## Non-Functional Requirements
1. **Password Hashing** - Client Side 
2. **Data Storage** - Local Storage
3. **Single Page Application** - HTML, JavaScript, CSS
4. **User Record**
   - **UserID** : The identification number for the user account 
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: NONE, Default: NONE, Identity: Yes, Nullable: No, Index: Yes, Unique: Yes, Primary Key: Yes, Foreign Key: No
   - **Username** : The username for the account provided by the user during account creation
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: None, Identity: No, Nullable: No, Index: No, Unique: Yes, Primary Key: No, Foreign Key: No
   - **PasswordHash** : The hashed password associated with the user account
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: None, Identity: No, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: No
   - **Active** : The boolean for whether the account is active or is deactivated where the user can no longer enter their account
     - *Field Properties* : DataType: Bool, Length: None, Default: 1, Identity: No, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: No
   - **Role** : The Role the account is associated with will either be a student or a parent role
     - *Field Properties* : DataType: Nvarchar, Length: 50, Default: Student, Identity: No, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: No
5. **Class Record**
   - **ClassID** : The identification number for the class entity
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: Yes, Primary Key: Yes, Foreign Key: No
   - **UserID** : The identification number for the user the class is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: Yes
   - **ClassName** : The name of the class entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: None, Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No
   - **ClassSubject** : The school subject of the class entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: No, Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No
   - **ClassDescription** : The description of the class entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 500, Default: None, Identity: No, Nullable: Yes, Index: No, Unique: No, Primary Key: No, Foreign Key: No
   - **ClassStatus** : The status of the class selected by the user
     - *Field Properties* : DataType: Nvarchar, Length: 50, Default: Upcoming, Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No, *Enum*: "Ongoing", "Upcoming", "Removed", or "Unavailable"
6. **Assignment Record**
   - **AssignmentID** : The identification number for the assignment entity
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: Yes, Primary Key: Yes, Foreign Key: No
   - **ClassID** : The identification number for the class entity the assignment is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: No, Nullable: No, Index: No, Unique: Yes, Primary Key: No, Foreign Key: Yes
   - **UserID** : The identification number for the user entity the assignment is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: Yes
   - **AssignmentName** : The name of the assignment entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: None, Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No
   - **AssignmentDueDate** : The due date of the assignment entity provided by the user
     - *Field Properties* : DataType: DateTime, Length: None, Default: None, Identity: No, Nullable: Yes, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No
   - **AssignmentDescription** : The description of the assignment entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 500, Default: None, Identity: No, Nullable: Yes, Index: No, Unique: No, Primary Key: No, Foreign Key: No
   - **AssignmentStatus** " : The status of the assignment selected by the user
     - *Field Properties* : DataType: Nvarchar, Length: 50, Default: "Upcoming", Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No, *Enum*: "Upcoming", "Due Today", "OverDue", "Submitted"
7. **Note Record**
   - **NoteID** : The identification number for the note entity
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: Yes, Primary Key: Yes, Foreign Key: No
   - **AssignmentID** : The identification number for the assignment the note entity is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: Yes
   - **ClassID** : The identification number for the class the note entity is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: Yes
   - **UserID** : The identification number for the user the note entity is associated to
     - *Field Properties* : DataType: UNIQUEIDENTIFIER, Length: None, Default: None, Identity: Yes, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: Yes
   - **NoteName** : The name of the note entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 100, Default: None, Identity: No, Nullable: No, Index: Yes, Unique: No, Primary Key: No, Foreign Key: No
   - **NoteDescription** : The description of the note entity provided by the user
     - *Field Properties* : DataType: Nvarchar, Length: 500, Default: None, Identity: No, Nullable: No, Index: No, Unique: No, Primary Key: No, Foreign Key: No
8. **User Interface**
   - Using a Blue, White, and Gray color scheme that is easy on the eyes.
   - Separate components into panels for the following: Login, Create Account, Class List, ClassDetail/AssignmentList, Class Modification, Assignment Detail/NoteList, Assignment Modification, Note Detail, Note Modification
   - Elements of the Page will use Aria Attributes
   - Elements for each Task must be Clear to the Users with easy to understand instructions.
9. **Role Feature Accessibility**
   - **Global Feature Access** : All users when logged in will be able to perform these, and non-logged in users can create accounts and login.
     - Login
     - Logout
     - Create Account
     - Delete Account
     - Reset Password
   - **Student Feature Access** : Student Users will have access to all features on the application once logged in.
   - **Parent Feature Access** : Parent Users will be able to view all of the information of the students classes, assignments, and notes, if associated with one but will not be able to create, update, and delete any of the class, assignment, and note entities.
10. **Usability**
    - Compatible Browsers are Internet Explorer, Chrome, Firefox, and Microsoft Edge.
    - Does not Provide any disability Accessibility. Accessible via only computers and not mobile.
11. **Security**
    - Input Sanitization will include restricting the users input as much as possible to the bare necessities for successful feature functionality and to prevent possible 
		errors, without hindering the user's experience. Including checking and removing possible code formats such as HTML and SQL.
    - Users that are inactive for more than thirty minutes will automatically be logged out.
    - The application must follow standard security practices for Single-Page Applications.
12. **Data Persistence** 
    - Entered User, Class, Assignment, and Note information must be stored on the client side and retained between user sessions. This will be handled through the 
		use of localStorage.
13. **User Access** 
    - The Application will only allow the logged in User to work with the data due to only one user being allowed in the system at a time due to local storage.
14. **Unit Testing**
    - All parameters in Create and Update procedures will have unit tests for each possible mishap that can happen such as null, empty string, too long 
		and testing for correct error messages.
    - Simulate user actions filling out the entire valid form and assert that the gathered payload object matches the expected schema along with also 
		testing for failure possibilities with validation.
    - Check all of the input forms for if they accept the correct data types.
    - Ensure the correct number of records appear when searching for a number of specific classes, assignments, and notes based on user assignment.
