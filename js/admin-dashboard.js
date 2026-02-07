// Check authentication
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
if (!currentUser || currentUser.role !== 'admin') {
    window.location.href = 'index.html';
}

// Display current date
document.getElementById('currentDate').innerHTML = `
    <i class="fas fa-calendar"></i> ${new Date().toLocaleDateString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    })}
`;

// Get data
function getAllInterns() {
    return JSON.parse(localStorage.getItem('interns')) || [];
}

function getAllTasks() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

// Load statistics
function loadStats() {
    const interns = getAllInterns();
    const tasks = getAllTasks();
    const submittedTasks = tasks.filter(t => t.status === 'submitted').length;
    const completedTasks = tasks.filter(t => t.status === 'approved').length;

    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${interns.length}</div>
                    <div class="stat-label">Total Interns</div>
                </div>
                <div class="stat-icon primary">
                    <i class="fas fa-users"></i>
                </div>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${tasks.length}</div>
                    <div class="stat-label">Total Tasks</div>
                </div>
                <div class="stat-icon success">
                    <i class="fas fa-tasks"></i>
                </div>
            </div>
        </div>
        <div class="stat-card warning">
            <div class="stat-header">
                <div>
                    <div class="stat-value">${submittedTasks}</div>
                    <div class="stat-label">Pending Review</div>
                </div>
                <div class="stat-icon warning">
                    <i class="fas fa-clock"></i>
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

// Load recent activity
function loadRecentActivity() {
    const tasks = getAllTasks().sort((a, b) => 
        new Date(b.submissionDate || 0) - new Date(a.submissionDate || 0)
    ).slice(0, 5);
    
    if (tasks.length === 0) {
        document.getElementById('recentActivity').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Recent Activity</h3>
            </div>
        `;
        return;
    }

    let html = '<table><thead><tr><th>Intern</th><th>Task</th><th>Status</th><th>Date</th></tr></thead><tbody>';
    
    tasks.forEach(task => {
        const intern = getAllInterns().find(i => i.id === task.internId);
        const internName = intern ? `${intern.firstName} ${intern.lastName}` : 'Unknown';
        html += `
            <tr>
                <td>${internName}</td>
                <td>${task.title}</td>
                <td>${getStatusBadge(task.status)}</td>
                <td>${task.submissionDate ? formatDate(task.submissionDate) : '-'}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    document.getElementById('recentActivity').innerHTML = html;
}

// Load interns
function loadInterns() {
    const interns = getAllInterns();
    
    if (interns.length === 0) {
        document.getElementById('internsTable').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No Interns Registered</h3>
            </div>
        `;
        return;
    }

    let html = `
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>College</th>
                <th>Department</th>
                <th>Year</th>
                <th>Join Date</th>
            </tr>
        </thead>
        <tbody>
    `;

    interns.forEach(intern => {
        html += `
            <tr>
                <td><strong>${intern.firstName} ${intern.lastName}</strong></td>
                <td>${intern.email}</td>
                <td>${intern.college}</td>
                <td>${intern.department}</td>
                <td>${intern.year}${getOrdinalSuffix(intern.year)} Year</td>
                <td>${formatDate(intern.joinDate)}</td>
            </tr>
        `;
    });

    html += '</tbody>';
    document.getElementById('internsTable').innerHTML = html;
}

// Load all tasks
function loadTasks() {
    const tasks = getAllTasks();
    
    if (tasks.length === 0) {
        document.getElementById('tasksTable').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-tasks"></i>
                <h3>No Tasks Created</h3>
                <p>Click "Add Task" to create your first task</p>
            </div>
        `;
        return;
    }

    let html = `
        <thead>
            <tr>
                <th>Task Title</th>
                <th>Assigned To</th>
                <th>Assigned Date</th>
                <th>Due Date</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
    `;

    tasks.forEach(task => {
        const intern = getAllInterns().find(i => i.id === task.internId);
        const internName = intern ? `${intern.firstName} ${intern.lastName}` : 'Unknown';
        
        html += `
            <tr>
                <td><strong>${task.title}</strong></td>
                <td>${internName}</td>
                <td>${formatDate(task.assignedDate)}</td>
                <td>${formatDate(task.dueDate)}</td>
                <td>${getStatusBadge(task.status)}</td>
            </tr>
        `;
    });

    html += '</tbody>';
    document.getElementById('tasksTable').innerHTML = html;
}

// Load submissions
function loadSubmissions() {
    const tasks = getAllTasks().filter(t => t.status === 'submitted');
    
    if (tasks.length === 0) {
        document.getElementById('submissionsTable').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Pending Submissions</h3>
                <p>All caught up!</p>
            </div>
        `;
        return;
    }

    let html = `
        <thead>
            <tr>
                <th>Intern</th>
                <th>Task</th>
                <th>Submitted On</th>
                <th>Submission Link</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
    `;

    tasks.forEach(task => {
        const intern = getAllInterns().find(i => i.id === task.internId);
        const internName = intern ? `${intern.firstName} ${intern.lastName}` : 'Unknown';
        
        html += `
            <tr>
                <td><strong>${internName}</strong></td>
                <td>${task.title}</td>
                <td>${formatDate(task.submissionDate)}</td>
                <td><a href="${task.submissionLink}" target="_blank" class="btn btn-outline btn-sm">
                    <i class="fas fa-external-link-alt"></i> View
                </a></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="openReviewModal(${task.id})">
                        <i class="fas fa-clipboard-check"></i> Review
                    </button>
                </td>
            </tr>
        `;
    });

    html += '</tbody>';
    document.getElementById('submissionsTable').innerHTML = html;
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
    document.querySelectorAll('main > section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    if (section === 'overview') {
        document.getElementById('overviewSection').style.display = 'block';
        loadStats();
        loadRecentActivity();
    } else if (section === 'interns') {
        document.getElementById('internsSection').style.display = 'block';
        loadInterns();
    } else if (section === 'tasks') {
        document.getElementById('tasksSection').style.display = 'block';
        loadTasks();
    } else if (section === 'submissions') {
        document.getElementById('submissionsSection').style.display = 'block';
        loadSubmissions();
    }
    
    event.target.closest('.nav-item').classList.add('active');
}

// Add task modal
function showAddTaskModal() {
    const interns = getAllInterns();
    let options = '<option value="">Select Intern</option>';
    interns.forEach(intern => {
        options += `<option value="${intern.id}">${intern.firstName} ${intern.lastName}</option>`;
    });
    document.getElementById('taskIntern').innerHTML = options;
    
    // Set today's date
    document.getElementById('taskAssignedDate').value = new Date().toISOString().split('T')[0];
    
    document.getElementById('addTaskModal').style.display = 'block';
}

function closeAddTaskModal() {
    document.getElementById('addTaskModal').style.display = 'none';
    document.getElementById('addTaskForm').reset();
}

function handleAddTask(event) {
    event.preventDefault();
    
    const internId = parseInt(document.getElementById('taskIntern').value);
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const assignedDate = document.getElementById('taskAssignedDate').value;
    const dueDate = document.getElementById('taskDueDate').value;
    
    const tasks = getAllTasks();
    const newTask = {
        id: tasks.length + 1,
        internId,
        title,
        description,
        assignedDate,
        dueDate,
        status: 'pending',
        submissionLink: null,
        submissionDate: null,
        feedback: null
    };
    
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    alert('Task created successfully!');
    closeAddTaskModal();
    showSection('tasks');
}

// Review modal
function openReviewModal(taskId) {
    const tasks = getAllTasks();
    const task = tasks.find(t => t.id === taskId);
    const intern = getAllInterns().find(i => i.id === task.internId);
    
    document.getElementById('reviewTaskId').value = taskId;
    document.getElementById('reviewContent').innerHTML = `
        <div style="background: var(--light); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem;">
            <h3 style="margin-bottom: 1rem; color: var(--primary);">${task.title}</h3>
            <p style="margin-bottom: 0.75rem;"><strong>Intern:</strong> ${intern.firstName} ${intern.lastName}</p>
            <p style="margin-bottom: 0.75rem;"><strong>Submitted:</strong> ${formatDate(task.submissionDate)}</p>
            <p style="margin-bottom: 0.75rem;"><strong>Description:</strong> ${task.description}</p>
            <p><strong>Submission Link:</strong> <a href="${task.submissionLink}" target="_blank">${task.submissionLink}</a></p>
        </div>
    `;
    
    document.getElementById('reviewModal').style.display = 'block';
}

function closeReviewModal() {
    document.getElementById('reviewModal').style.display = 'none';
    document.getElementById('reviewForm').reset();
}

function handleReview(event) {
    event.preventDefault();
    approveTask();
}

function approveTask() {
    const taskId = parseInt(document.getElementById('reviewTaskId').value);
    const feedback = document.getElementById('feedback').value;
    
    const tasks = getAllTasks();
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex !== -1) {
        tasks[taskIndex].status = 'approved';
        tasks[taskIndex].feedback = feedback;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        alert('Task approved successfully!');
        closeReviewModal();
        showSection('submissions');
    }
}

function rejectTask() {
    const taskId = parseInt(document.getElementById('reviewTaskId').value);
    const feedback = document.getElementById('feedback').value;
    
    if (!feedback) {
        alert('Please provide feedback before rejecting');
        return;
    }
    
    const tasks = getAllTasks();
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    
    if (taskIndex !== -1) {
        tasks[taskIndex].status = 'pending';
        tasks[taskIndex].feedback = feedback;
        tasks[taskIndex].submissionLink = null;
        tasks[taskIndex].submissionDate = null;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        
        alert('Task rejected. Intern will be notified.');
        closeReviewModal();
        showSection('submissions');
    }
}

// Logout
function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Initialize
loadStats();
loadRecentActivity();

// Close modals on outside click
window.onclick = function(event) {
    const addModal = document.getElementById('addTaskModal');
    const reviewModal = document.getElementById('reviewModal');
    if (event.target == addModal) closeAddTaskModal();
    if (event.target == reviewModal) closeReviewModal();
}
