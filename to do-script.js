// Check if logged in
if (!sessionStorage.getItem('loggedIn')) {
    window.location.href = 'index.html';
}

document.getElementById('username').textContent = sessionStorage.getItem('username') || 'User';

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
let editingIndex = -1;

const newTaskInput = document.getElementById('newTask');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalSpan = document.getElementById('total');
const completedSpan = document.getElementById('completed');
const logoutBtn = document.getElementById('logoutBtn');

// Event listeners
addBtn.addEventListener('click', addOrEditTask);
newTaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addOrEditTask();
});
logoutBtn.addEventListener('click', logout);

// Functions
function addOrEditTask() {
    const taskText = newTaskInput.value.trim();
    if (!taskText) return;
    
    if (editingIndex >= 0) {
        tasks[editingIndex].text = taskText;
        editingIndex = -1;
        addBtn.textContent = 'Add';
    } else {
        tasks.push({ text: taskText, completed: false });
    }
    
    newTaskInput.value = '';
    saveAndRender();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
}

function editTask(index) {
    newTaskInput.value = tasks[index].text;
    newTaskInput.focus();
    editingIndex = index;
    addBtn.textContent = 'Update';
}

function deleteTask(index) {
    if (confirm('Delete this task?')) {
        tasks.splice(index, 1);
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    totalSpan.textContent = `Total: ${total}`;
    completedSpan.textContent = `Done: ${completed}`;
    
    if (total === 0) {
        taskList.innerHTML = '<div class="empty-state">🎉 No tasks yet! Add one above.</div>';
        return;
    }
    
    taskList.innerHTML = tasks.map((task, index) => `
        <li class="task-item">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${index})">
            <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        </li>
    `).join('');
}

function logout() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}

// Initial render
renderTasks();