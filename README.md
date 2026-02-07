# 🚀 InternHub - Enhanced Edition

Complete Intern Portal & Task Management System with Backend Integration**

---

## 🎯 Quick Start

### Option 1: Demo Mode (No Setup Required)

```bash
# Extract ZIP
# Open index.html in browser
# Login: intern@demo.com / intern123
```

✅ **Works immediately** - No server, no database, no installation!

### Option 2: With Backend

```bash
# 1. Import database
mysql -u root -p < backend/database.sql

# 2. Configure backend/api.php (update DB credentials)

# 3. Enable backend in js/auth.js
USE_BACKEND: true

# 4. Run PHP server
php -S localhost:8000
```
---

## 📦 What's Included?

### Frontend (HTML/CSS/JS)
- ✅ Enhanced login page with validation
- ✅ Intern dashboard with task management
- ✅ Admin dashboard with user management
- ✅ Dark/Light theme toggle
- ✅ Fully responsive design
- ✅ Certificate generation

### Backend (PHP)
- ✅ Login API endpoint
- ✅ Register API endpoint
- ✅ Password hashing (bcrypt)
- ✅ Email validation
- ✅ MySQL database schema

### Features
- ✅ Form validation (inline errors)
- ✅ Loading spinners
- ✅ Success/Error alerts
- ✅ Remember me
- ✅ Forgot password UI
- ✅ Password show/hide
- ✅ Keyboard shortcuts (ESC)
- ✅ ARIA accessibility
- ✅ Role-based routing

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Intern | intern@demo.com | intern123 |
| Admin | admin@demo.com | admin123 |

---

## 📊 Tech Stack

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Font Awesome 6 (icons)
- Google Fonts (Playfair Display + DM Sans)
- LocalStorage/SessionStorage

### Backend
- PHP 7.4+
- MySQL 5.7+
- PDO for database
- Password hashing (bcrypt)

### Optional
- Python Flask (alternative backend)
- Node.js Express (alternative backend)

---

## 📁 File Structure

```
InternHub-Enhanced/
├── index.html                 # Login page
├── intern-dashboard.html      # Intern dashboard
├── admin-dashboard.html       # Admin dashboard
├── css/
│   └── style.css             # Enhanced styles + dark mode
├── js/
│   ├── auth.js               # Authentication + validation
│   ├── intern-dashboard.js   # Intern functionality
│   └── admin-dashboard.js    # Admin functionality
├── backend/
│   ├── api.php               # PHP API
│   ├── database.sql          # MySQL schema
│   └── api.py                # Python example (optional)
├── IMPLEMENTATION.md          # Complete setup guide
└── README.md                  # This file
```

---

