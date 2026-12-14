let taskInput = document.getElementById('task-input');
let taskList = document.getElementById('task-list');


let tasks = [
    { id: 1, task: 'drink a bottle of water', priority: 'medium', isCompleted: false },
    { id: 2, task: 'study for 2 hrs', priority: 'medium', isCompleted: false },
]


const showTasks = () => {
    tasks.forEach((value) => {
        const li = document.createElement('li');
        li.innerHTML = `<li class="task-item">
        <span class="task-text">${value.task}</span>
        <span>${value.priority}</span>
        <button class="delete-btn" onclick="deleteTask(id)">
        <i class="fa-solid fa-trash"></i>
        </button>
        </li>`

        if(value.isCompleted) li.style.textDecoration = 'StrikeThrough'
        taskList.appendChild(li);
        taskList.style.listStyleType = 'none'
    })
}

showTasks();


document.addEventListener('keydown', (event) => {
    let key = event.key;

    if (key == 'Enter' && taskInput.value != '') {
        addTask();
    }

})

const addTask = () => {
    let task = taskInput.value;
    const li = document.createElement('li');
    li.innerHTML = `<li class="task-item">
                    <span class="task-text">${task}</span>
                    <button class="delete-btn" onclick="deleteTask(this)">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </li>`
    taskList.appendChild(li);
    taskList.style.listStyleType = 'none'
}

function deleteTask(button) {
    const taskItem = button.parentElement;
    taskItem.remove();
}