// ========================================
// CONFIGURATION  
// ========================================

const CONFIG = {
    // Set to true to use backend API, false for demo mode
    USE_BACKEND: false,
    API_BASE_URL: 'http://localhost:3000/api', // Change this to your backend URL
    ENDPOINTS: {
        login: '/login',
        register: '/register',
        forgotPassword: '/forgot-password'
    }
};

// ========================================
// INITIALIZE DEMO DATA
// ========================================

function initializeDemoData() {
    if (!localStorage.getItem('interns')) {
        const demoInterns = [
            {
                id: 1,
                email: 'intern@demo.com',
                password: 'intern123',
                firstName: 'John',
                lastName: 'Doe',
                phone: '+1234567890',
                college: 'MIT',
                department: 'Computer Science',
                year: '3',
                joinDate: '2024-01-15',
                tasksCompleted: 8,
                tasksInProgress: 2
            }
        ];
        localStorage.setItem('interns', JSON.stringify(demoInterns));
    }

    if (!localStorage.getItem('admin')) {
        const admin = {
            email: 'admin@demo.com',
            password: 'admin123',
            name: 'Admin User'
        };
        localStorage.setItem('admin', JSON.stringify(admin));
    }

    if (!localStorage.getItem('tasks')) {
        const demoTasks = [
            {
                id: 1,
                internId: 1,
                title: 'Complete React Tutorial',
                description: 'Build a todo app using React hooks and context API',
                assignedDate: '2024-01-20',
                dueDate: '2024-02-01',
                status: 'approved',
                submissionLink: 'https://github.com/johndoe/react-todo',
                submissionDate: '2024-01-28',
                feedback: 'Excellent work! Clean code and good practices.'
            },
            {
                id: 2,
                internId: 1,
                title: 'Database Design Project',
                description: 'Design and implement a normalized database for an e-commerce system',
                assignedDate: '2024-01-22',
                dueDate: '2024-02-05',
                status: 'submitted',
                submissionLink: 'https://github.com/johndoe/ecommerce-db',
                submissionDate: '2024-01-30',
                feedback: null
            },
            {
                id: 3,
                internId: 1,
                title: 'API Integration Task',
                description: 'Integrate REST API with frontend application',
                assignedDate: '2024-01-25',
                dueDate: '2024-02-08',
                status: 'pending',
                submissionLink: null,
                submissionDate: null,
                feedback: null
            }
        ];
        localStorage.setItem('tasks', JSON.stringify(demoTasks));
    }
}

initializeDemoData();

// ========================================
// THEME MANAGEMENT
// ========================================

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

initTheme();

// ========================================
// ROLE MANAGEMENT
// ========================================

let currentRole = 'intern';

function switchRole(role) {
    currentRole = role;
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.role-btn').classList.add('active');
    clearAlert();
}

// ========================================
// VALIDATION FUNCTIONS
// ========================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function validatePhone(phone) {
    const re = /^[0-9+\-\s()]{10,}$/;
    return re.test(phone);
}

function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    if (inputElement) {
        inputElement.classList.add('error');
        inputElement.setAttribute('aria-invalid', 'true');
    }
}

function clearFieldError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    if (inputElement) {
        inputElement.classList.remove('error');
        inputElement.setAttribute('aria-invalid', 'false');
    }
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
    document.querySelectorAll('input, select').forEach(el => {
        el.classList.remove('error');
        el.setAttribute('aria-invalid', 'false');
    });
}

// ========================================
// ALERT MESSAGES
// ========================================

function showAlert(message, type = 'error', containerId = 'alertMessage') {
    const alertElement = document.getElementById(containerId);
    if (!alertElement) return;
    
    alertElement.textContent = message;
    alertElement.className = `alert alert-${type}`;
    alertElement.style.display = 'block';
    alertElement.setAttribute('role', 'alert');
    
    if (type === 'success') {
        setTimeout(() => {
            alertElement.style.display = 'none';
        }, 5000);
    }
}

function clearAlert(containerId = 'alertMessage') {
    const alertElement = document.getElementById(containerId);
    if (alertElement) {
        alertElement.style.display = 'none';
    }
}

// ========================================
// LOADING STATE
// ========================================

function setButtonLoading(buttonId, isLoading) {
    const button = document.getElementById(buttonId);
    if (!button) return;
    
    const spinner = button.querySelector('.spinner');
    const text = button.querySelector('span');
    const icon = button.querySelector('i:not(.spinner i)');
    
    if (isLoading) {
        button.disabled = true;
        button.classList.add('loading');
        if (spinner) spinner.style.display = 'inline-block';
        if (icon) icon.style.display = 'none';
    } else {
        button.disabled = false;
        button.classList.remove('loading');
        if (spinner) spinner.style.display = 'none';
        if (icon) icon.style.display = 'inline-block';
    }
}

// ========================================
// PASSWORD TOGGLE
// ========================================

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = event.currentTarget;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// ========================================
// LOGIN HANDLER
// ========================================

async function handleLogin(event) {
    event.preventDefault();
    clearAllErrors();
    clearAlert();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    let isValid = true;
    
    if (!email) {
        showFieldError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!password) {
        showFieldError('password', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showFieldError('password', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (!isValid) return;
    
    setButtonLoading('loginBtn', true);
    
    try {
        let result;
        
        if (CONFIG.USE_BACKEND) {
            result = await loginWithBackend(email, password, currentRole);
        } else {
            result = await loginWithDemo(email, password, currentRole);
        }
        
        if (result.success) {
            sessionStorage.setItem('currentUser', JSON.stringify(result.user));
            
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            
            showAlert('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                if (result.user.role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else {
                    window.location.href = 'intern-dashboard.html';
                }
            }, 1000);
        } else {
            showAlert(result.message || 'Invalid credentials', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('An error occurred. Please try again.', 'error');
    } finally {
        setButtonLoading('loginBtn', false);
    }
}

async function loginWithBackend(email, password, role) {
    const response = await fetch(`${CONFIG.API_BASE_URL}${CONFIG.ENDPOINTS.login}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
    });
    return await response.json();
}

async function loginWithDemo(email, password, role) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (role === 'admin') {
        const admin = JSON.parse(localStorage.getItem('admin'));
        if (email === admin.email && password === admin.password) {
            return { success: true, user: { role: 'admin', ...admin } };
        }
    } else {
        const interns = JSON.parse(localStorage.getItem('interns'));
        const intern = interns.find(i => i.email === email && i.password === password);
        if (intern) {
            return { success: true, user: { role: 'intern', ...intern } };
        }
    }
    
    return { success: false, message: 'Invalid email or password' };
}

// ========================================
// REGISTRATION HANDLER
// ========================================

async function handleRegister(event) {
    event.preventDefault();
    clearAllErrors();
    clearAlert('regAlertMessage');
    
    const firstName = document.getElementById('regFirstName').value.trim();
    const lastName = document.getElementById('regLastName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const college = document.getElementById('regCollege').value.trim();
    const department = document.getElementById('regDepartment').value.trim();
    const year = document.getElementById('regYear').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    let isValid = true;
    
    if (!firstName) { showFieldError('regFirstName', 'First name is required'); isValid = false; }
    if (!lastName) { showFieldError('regLastName', 'Last name is required'); isValid = false; }
    
    if (!email) {
        showFieldError('regEmail', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('regEmail', 'Please enter a valid email address');
        isValid = false;
    } else {
        const interns = JSON.parse(localStorage.getItem('interns'));
        if (interns.find(i => i.email === email)) {
            showFieldError('regEmail', 'Email already registered');
            isValid = false;
        }
    }
    
    if (!phone) {
        showFieldError('regPhone', 'Phone number is required');
        isValid = false;
    } else if (!validatePhone(phone)) {
        showFieldError('regPhone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    if (!college) { showFieldError('regCollege', 'College is required'); isValid = false; }
    if (!department) { showFieldError('regDepartment', 'Department is required'); isValid = false; }
    if (!year) { showFieldError('regYear', 'Year is required'); isValid = false; }
    
    if (!password) {
        showFieldError('regPassword', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showFieldError('regPassword', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showFieldError('regConfirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('regConfirmPassword', 'Passwords do not match');
        isValid = false;
    }
    
    if (!isValid) return;
    
    setButtonLoading('registerBtn', true);
    
    try {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const interns = JSON.parse(localStorage.getItem('interns'));
        const newIntern = {
            id: interns.length + 1,
            email, password, firstName, lastName, phone, college, department, year,
            joinDate: new Date().toISOString().split('T')[0],
            tasksCompleted: 0,
            tasksInProgress: 0
        };
        
        interns.push(newIntern);
        localStorage.setItem('interns', JSON.stringify(interns));
        
        showAlert('Registration successful! You can now login.', 'success', 'regAlertMessage');
        
        setTimeout(() => {
            closeRegisterModal();
            document.getElementById('email').value = email;
            showAlert('Account created! Please login.', 'success');
        }, 2000);
    } catch (error) {
        console.error('Registration error:', error);
        showAlert('An error occurred. Please try again.', 'error', 'regAlertMessage');
    } finally {
        setButtonLoading('registerBtn', false);
    }
}

// ========================================
// FORGOT PASSWORD
// ========================================

async function handleForgotPassword(event) {
    event.preventDefault();
    clearAllErrors();
    clearAlert('forgotAlertMessage');
    
    const email = document.getElementById('forgotEmail').value.trim();
    
    if (!email) {
        showFieldError('forgotEmail', 'Email is required');
        return;
    }
    
    if (!validateEmail(email)) {
        showFieldError('forgotEmail', 'Please enter a valid email address');
        return;
    }
    
    setButtonLoading('forgotBtn', true);
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        showAlert('Password reset link sent to your email!', 'success', 'forgotAlertMessage');
        setTimeout(() => closeForgotPassword(), 2000);
    } catch (error) {
        showAlert('An error occurred. Please try again.', 'error', 'forgotAlertMessage');
    } finally {
        setButtonLoading('forgotBtn', false);
    }
}

// ========================================
// MODAL HANDLERS
// ========================================

function showRegisterModal() {
    clearAllErrors();
    clearAlert('regAlertMessage');
    document.getElementById('registerModal').style.display = 'block';
    document.getElementById('regFirstName').focus();
}

function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('registerForm').reset();
    clearAllErrors();
}

function showForgotPassword() {
    clearAllErrors();
    clearAlert('forgotAlertMessage');
    document.getElementById('forgotPasswordModal').style.display = 'block';
    document.getElementById('forgotEmail').focus();
}

function closeForgotPassword() {
    document.getElementById('forgotPasswordModal').style.display = 'none';
    document.getElementById('forgotPasswordForm').reset();
    clearAllErrors();
}

// ========================================
// KEYBOARD SUPPORT
// ========================================

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeRegisterModal();
        closeForgotPassword();
    }
});

window.onclick = function(event) {
    const registerModal = document.getElementById('registerModal');
    const forgotModal = document.getElementById('forgotPasswordModal');
    
    if (event.target == registerModal) closeRegisterModal();
    if (event.target == forgotModal) closeForgotPassword();
}

// ========================================
// REMEMBER ME
// ========================================

window.addEventListener('DOMContentLoaded', () => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('email').value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});
