// Check authentication
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
if (!currentUser || currentUser.role !== 'intern') {
    window.location.href = 'index.html';
}

// Display current user info
document.getElementById('userInfo').innerHTML = `
    <h3>${currentUser.firstName} ${currentUser.lastName}</h3>
    <p>${currentUser.department}</p>
`;

// Display current date
document.getElementById('currentDate').innerHTML = `
    <i class="fas fa-calendar"></i> ${new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    })}
`;

// Get intern's tasks
function getInternTasks() {
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    return allTasks.filter(task => task.internId === currentUser.id);
}

// Load dashboard statistics
function loadStats() {
    const tasks = getInternTasks();
    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter(t => t.status === 'pending').length;
    const submittedTasks = tasks.filter(t => t.status === 'submitted').length;
    const completedTasks = tasks.filter(t => t.status === 'approved').length;

    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${totalTasks}</div>
                    <div class="stat-label">Total Tasks</div>
                </div>
                <div class="stat-icon primary">
                    <i class="fas fa-tasks"></i>
                </div>
            </div>
        </div>

        <div class="stat-card warning">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${pendingTasks}</div>
                    <div class="stat-label">Pending Tasks</div>
                </div>
                <div class="stat-icon warning">
                    <i class="fas fa-clock"></i>
                </div>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${submittedTasks}</div>
                    <div class="stat-label">Under Review</div>
                </div>
                <div class="stat-icon success">
                    <i class="fas fa-hourglass-half"></i>
                </div>
            </div>
        </div>

        <div class="stat-card success">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${completedTasks}</div>
                    <div class="stat-label">Completed</div>
                </div>
                <div class="stat-icon success">
                    <i class="fas fa-check-circle"></i>
                </div>
            </div>
        </div>
    `;
}

// Load recent tasks
function loadRecentTasks() {
    const tasks = getInternTasks().slice(0, 5);
    
    if (tasks.length === 0) {
        document.getElementById('recentTasksTable').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Tasks Yet</h3>
                <p>Tasks assigned by admin will appear here</p>
            </div>
        `;
        return;
    }

    let tableHTML = `
        <thead>
            <tr>
                <th>Task Title</th>
                <th>Assigned Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
    `;

    tasks.forEach(task => {
        const statusBadge = getStatusBadge(task.status);
        const actionButtons = getActionButtons(task);
        
        tableHTML += `
            <tr>
                <td><strong>${task.title}</strong></td>
                <td>${formatDate(task.assignedDate)}</td>
                <td>${formatDate(task.dueDate)}</td>
                <td>${statusBadge}</td>
                <td>${actionButtons}</td>
            </tr>
        `;
    });

    tableHTML += '</tbody>';
    document.getElementById('recentTasksTable').innerHTML = tableHTML;
}

// Load all tasks
function loadAllTasks() {
    const tasks = getInternTasks();
    
    if (tasks.length === 0) {
        document.getElementById('allTasksTable').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Tasks Assigned</h3>
                <p>Check back later for new tasks</p>
            </div>
        `;
        return;
    }

    let tableHTML = `
        <thead>
            <tr>
                <th>Task Title</th>
                <th>Description</th>
                <th>Assigned</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
    `;

    tasks.forEach(task => {
        const statusBadge = getStatusBadge(task.status);
        const actionButtons = getActionButtons(task);
        
        tableHTML += `
            <tr>
                <td><strong>${task.title}</strong></td>
                <td>${task.description.substring(0, 60)}...</td>
                <td>${formatDate(task.assignedDate)}</td>
                <td>${formatDate(task.dueDate)}</td>
                <td>${statusBadge}</td>
                <td>${actionButtons}</td>
            </tr>
        `;
    });

    tableHTML += '</tbody>';
    document.getElementById('allTasksTable').innerHTML = tableHTML;
}

// Load certificates
function loadCertificates() {
    const approvedTasks = getInternTasks().filter(t => t.status === 'approved');
    
    if (approvedTasks.length === 0) {
        document.getElementById('certificatesContent').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-certificate"></i>
                <h3>No Certificates Yet</h3>
                <p>Complete tasks to earn certificates</p>
            </div>
        `;
        return;
    }

    let html = '<div class="stats-grid">';
    html += `
        <div class="stat-card success">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${approvedTasks.length}</div>
                    <div class="stat-label">Tasks Completed</div>
                </div>
                <div class="stat-icon success">
                    <i class="fas fa-trophy"></i>
                </div>
            </div>
        </div>
    `;
    html += '</div>';

    html += '<div class="card-header" style="margin-top: 2rem;"><h2>Generate Certificate</h2></div>';
    html += `
        <div style="text-align: center; padding: 2rem;">
            <p style="margin-bottom: 1.5rem;">You have completed ${approvedTasks.length} task(s). Generate your completion certificate below.</p>
            <button class="btn btn-success" onclick="generateCertificate()">
                <i class="fas fa-download"></i>
                <span>Download Certificate</span>
            </button>
        </div>
    `;

    document.getElementById('certificatesContent').innerHTML = html;
}

// Load profile
function loadProfile() {
    const intern = currentUser;
    const tasks = getInternTasks();
    const completedTasks = tasks.filter(t => t.status === 'approved').length;

    document.getElementById('profileContent').innerHTML = `
        <div class="stats-grid" style="margin-bottom: 2rem;">
            <div class="stat-card">
                <div class="stat-label">Member Since</div>
                <div class="stat-value" style="font-size: 1.5rem;">${formatDate(intern.joinDate)}</div>
            </div>
            <div class="stat-card success">
                <div class="stat-label">Tasks Completed</div>
                <div class="stat-value" style="font-size: 1.5rem;">${completedTasks}</div>
            </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <div>
                <h3 style="margin-bottom: 1rem; color: var(--primary);">Personal Information</h3>
                <div style="display: grid; gap: 1rem;">
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">Full Name</div>
                        <div style="font-weight: 600;">${intern.firstName} ${intern.lastName}</div>
                    </div>
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">Email</div>
                        <div style="font-weight: 600;">${intern.email}</div>
                    </div>
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">Phone</div>
                        <div style="font-weight: 600;">${intern.phone}</div>
                    </div>
                </div>
            </div>
            <div>
                <h3 style="margin-bottom: 1rem; color: var(--primary);">Academic Information</h3>
                <div style="display: grid; gap: 1rem;">
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">College</div>
                        <div style="font-weight: 600;">${intern.college}</div>
                    </div>
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">Department</div>
                        <div style="font-weight: 600;">${intern.department}</div>
                    </div>
                    <div>
                        <div style="color: var(--gray); font-size: 0.9rem; margin-bottom: 0.25rem;">Year</div>
                        <div style="font-weight: 600;">${intern.year}${getOrdinalSuffix(intern.year)} Year</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Helper functions
function getStatusBadge(status) {
    const badges = {
        'pending': '<span class="badge badge-pending">Pending</span>',
        'submitted': '<span class="badge badge-submitted">Submitted</span>',
        'approved': '<span class="badge badge-approved">Approved</span>'
    };
    return badges[status] || status;
}

function getActionButtons(task) {
    if (task.status === 'pending') {
        return `<button class="btn btn-primary btn-sm" onclick="openSubmitModal(${task.id})">
                    <i class="fas fa-upload"></i> Submit
                </button>`;
    } else if (task.status === 'submitted') {
        return '<span style="color: var(--gray);">Under Review</span>';
    } else if (task.status === 'approved') {
        return `<button class="btn btn-success btn-sm" onclick="viewFeedback(${task.id})">
                    <i class="fas fa-eye"></i> View
                </button>`;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    if (j == 1 && k != 11) return "st";
    if (j == 2 && k != 12) return "nd";
    if (j == 3 && k != 13) return "rd";
    return "th";
}

// Navigation
function showSection(section) {
    // Hide all sections
    document.querySelectorAll('main > section').forEach(s => s.style.display = 'none');
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    // Show selected section
    if (section === 'overview') {
        document.getElementById('overviewSection').style.display = 'block';
        loadStats();
        loadRecentTasks();
    } else if (section === 'tasks') {
        document.getElementById('tasksSection').style.display = 'block';
        loadAllTasks();
    } else if (section === 'certificates') {
        document.getElementById('certificatesSection').style.display = 'block';
        loadCertificates();
    } else if (section === 'profile') {
        document.getElementById('profileSection').style.display = 'block';
        loadProfile();
    }
    
    // Add active class to clicked nav item
    event.target.closest('.nav-item').classList.add('active');
}

// Task submission
function openSubmitModal(taskId) {
    document.getElementById('submitTaskId').value = taskId;
    document.getElementById('submitTaskModal').style.display = 'block';
}

function closeSubmitModal() {
    document.getElementById('submitTaskModal').style.display = 'none';
    document.getElementById('submitTaskForm').reset();
}

function handleTaskSubmit(event) {
    event.preventDefault();
    
    const taskId = parseInt(document.getElementById('submitTaskId').value);
    const submissionLink = document.getElementById('submissionLink').value;
    
    // Update task
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex !== -1) {
        tasks[taskIndex].status = 'submitted';
        tasks[taskIndex].submissionLink = submissionLink;
        tasks[taskIndex].submissionDate = new Date().toISOString();
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        alert('Task submitted successfully!');
        closeSubmitModal();
        showSection('tasks');
    }
}

function viewFeedback(taskId) {
    const tasks = JSON.parse(localStorage.getItem('tasks'));
    const task = tasks.find(t => t.id === taskId);
    
    if (task && task.feedback) {
        alert(`Feedback: ${task.feedback}`);
    } else {
        alert('No feedback available yet.');
    }
}

// Certificate generation
function generateCertificate() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#0A2540');
    gradient.addColorStop(1, '#1A3A52');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#FF6B35';
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    // Inner border
    ctx.strokeStyle = '#F7B801';
    ctx.lineWidth = 3;
    ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 60px Playfair Display, serif';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 150);

    // Subtitle
    ctx.font = '24px DM Sans, sans-serif';
    ctx.fillStyle = '#F7B801';
    ctx.fillText('This is to certify that', canvas.width / 2, 250);

    // Name
    ctx.font = 'bold 50px Playfair Display, serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`${currentUser.firstName} ${currentUser.lastName}`, canvas.width / 2, 340);

    // Details
    ctx.font = '24px DM Sans, sans-serif';
    ctx.fillStyle = '#F7B801';
    ctx.fillText('has successfully completed the internship program at', canvas.width / 2, 420);

    // Company
    ctx.font = 'bold 36px Playfair Display, serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('InternHub Technologies', canvas.width / 2, 490);

    // Date
    ctx.font = '22px DM Sans, sans-serif';
    ctx.fillStyle = '#F7B801';
    ctx.fillText(`Issue Date: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`, canvas.width / 2, 580);

    // Certificate ID
    const certId = 'IH' + currentUser.id + '-' + Date.now().toString().slice(-6);
    ctx.font = '18px DM Sans, sans-serif';
    ctx.fillStyle = '#999';
    ctx.fillText(`Certificate ID: ${certId}`, canvas.width / 2, 650);

    // Signature line
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 150, 720);
    ctx.lineTo(canvas.width / 2 + 150, 720);
    ctx.stroke();

    ctx.font = '20px DM Sans, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Authorized Signature', canvas.width / 2, 750);

    // Download
    const link = document.createElement('a');
    link.download = `InternHub_Certificate_${currentUser.firstName}_${currentUser.lastName}.png`;
    link.href = canvas.toDataURL();
    link.click();
}

// Logout
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize dashboard
loadStats();
loadRecentTasks();

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('submitTaskModal');
    if (event.target == modal) {
        closeSubmitModal();
    }
}
