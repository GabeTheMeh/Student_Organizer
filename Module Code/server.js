/**
 * @file server.js
 * @date 2026-03-26 to 2026-04-28
 * @author Gabriel Dillon
 * @description The server.js server file for the student organizer single page application.
 */
const express = require('express');
const jwt = require('jsonwebtoken');
const path = require('path');
const authMiddleware = require('./middleware/auth');
const PORT = 3000;
const app = express();

const jwt = require('jsonwebtoken');
// ... other imports

// Login route (conceptual, assumes you have user retrieval/validation logic)
app.post('/api/login', async (req, res) => {
    // 1. Validate user credentials (check database for user, compare passwords with bcrypt)
    // const user = await User.findOne({ email: req.body.email });
    // const validPassword = await bcrypt.compare(req.body.password, user.password);

    if (/* credentials are valid */ true) { 
        // 2. Create the token payload (e.g., user ID, username)
        const payload = { userId: '123', username: 'testuser' }; 
        
        // 3. Sign the token with your secret key and set an expiration time
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
        
        // 4. Send the token back to the client
        res.status(200).json({ message: 'Login successful', token: token });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


const fakeKey = "xx99examplekey99xx";

const authenticateToken = require('./middleware/auth');

// A protected route
app.get('/api/profile', authenticateToken, (req, res) => {
    // This code only runs if the token is valid
    res.status(200).json({ 
        message: `Welcome, ${req.user.username}! This is protected data.` 
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

