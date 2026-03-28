# Quickcare - Smart Hospital Finder

A modern web-based hospital management and search system with admin registration and login functionality built with HTML, CSS, and JavaScript.

## Features

✨ **Admin Authentication**
- User registration with email validation
- Secure login system
- Password confirmation during registration

🏥 **Hospital Management**
- Add new hospitals with details (name, location, specialization, beds, rating, cost)
- Search hospitals by location and specialization
- View all hospitals in an organized card layout
- Delete hospital entries
- Sort results by rating

🎨 **Modern UI/UX**
- Beautiful gradient design
- Responsive layout (works on mobile, tablet, desktop)
- Smooth animations and transitions
- Real-time validation

💾 **Data Storage**
- Browser-based localStorage for persistent data
- No server database required
- Data persists between sessions

## Getting Started

### Option 1: Simple Browser Approach (No Installation)
1. Simply open `index.html` directly in your web browser
2. The app will work with all data stored locally in your browser

### Option 2: With Node.js Server

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Navigate to the project directory**
   ```bash
   cd "c:\Users\HP-PC\OneDrive\Desktop\java project"
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   - Navigate to `http://localhost:3000`

## Default Login Credentials

```
Username: admin
Password: admin
```

## Usage

### First Time Users
1. Click "Register" on the login page
2. Enter username (min 3 characters), password (min 4 characters), confirm password, and email
3. Click "Register" button
4. You'll be automatically logged in

### Existing Users
1. Enter your username and password
2. Click "Login"

### Once Logged In
1. **Search Hospitals**: Use location and specialization filters to find hospitals
2. **Add Hospital**: Fill in hospital details and click "Add Hospital"
3. **View All**: Click "Load All" to see all hospitals in the database
4. **Delete**: Click "Delete" on any hospital card to remove it
5. **Logout**: Click "Logout" button in the top right

## File Structure

```
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── app.js              # JavaScript logic and functionality
├── server.js           # Express server (optional)
├── package.json        # Node.js dependencies
└── README.md           # This file
```

## Technical Details

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage**: Browser LocalStorage API
- **Server**: Express.js (optional - for better file serving)
- **No external dependencies** for the core app (if using browser approach)

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security Notes

⚠️ **Important**: This is a demonstration application. For production use:
- Use proper password hashing (bcrypt, argon2, etc.)
- Implement a real backend with authentication tokens
- Use HTTPS for data transmission
- Store sensitive data securely
- Implement proper access controls

## Future Enhancements

- [ ] Backend API with database
- [ ] User profile management
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Hospital ratings and reviews
- [ ] Appointment booking system
- [ ] Doctor directory
- [ ] Export data to CSV/PDF

## License

MIT

## Support

For issues or questions, please create an issue in the project repository.
