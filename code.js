let tasks_block = document.querySelector('.tasks_block');
const add_button = document.querySelector('.add_button');
//let tasks=[
  //{
  //"name": "do homework!!! important",
  //"isDone": false
  //},
  //{
    //"name": "buy milk",
    //"isDone": false
  //},
  //{
    //"name": "go to hakaton",
    //"isDone": false
  //},
//];
!localStorage.tasks? tasks=[]: tasks = JSON.parse(localStorage.getItem('tasks'));

const showAllTasks = () =>{
 let str = '';
  if (tasks.length==0){
    str+='<h2>Now not any tasks!</h2>'
  }
  else{
    str+='<h2>List my to do</h2>'
    str+=`<div class="panel">
    <button class='button' onclick='sortTasks()'>sort</button>
    <button class='button' onclick='showNotDoneTasks()'>do it</button>
    <button class='button' onclick='showAllTasks()'>show all</button>
    </div>`;
    str += '<div class = "list_tasks">';
    tasks.map((item, index)=>{
      str+=ShowTask(item, index);
    })
    str+='</div>'
    }
    tasks_block.innerHTML = str;
    tasks.forEach((task, index) =>{
        const taskElement = document.getElementById(index.toString());
        const taskText = taskElement.querySelector('.task_text');
        taskText.addEventListener('click', () => toggleTaskStatus(index));
    });
}

const showTask = (type, block) => {
  str = '';
  str += '<div class="list_tasks" id = $(block) ondrop = "drop(event)" ondragover = dragover(event)">';
  tasks.map((item, index) => {
    if (type == item.type)
      str +=showTask(item, index);
  })
  str += '<div>';
  return str;
}

const ShowTask = (task, index) =>{
    const statusIcon = task.isDone ? '✔' : '❌';
    const taskStatusClass = task.isDone ? 'done' : 'not-done';
  return `
  <div class='task' id=${index}>
<span class='task_text ${taskStatusClass}'>${task.name} ${statusIcon}</span>
<button class='task_button' onclick='toggleTaskStatus(${index})'>change status</button>
<button class='task_button' onclick='updateTask(${index})'>update</button>
<button class='task_button' onclick='deleteTask(${index})'>delete</button>
</div>
`;
};
showAllTasks();

add_button.addEventListener('click', () => {
    let tasksInput = document.querySelector('.task_name');
    let tasks_value = tasksInput.value.trim();
    
    if (tasks_value !== '') {
    tasks.push({
    "name": tasks_value,
    "isDone": false
    });
    
    tasksInput.value = ''; // Очищаем поле ввода после добавления задачи
    showAllTasks();
    tasksInput.style.border = '';
    } 
    else 
    {
    tasksInput.style.border = '2px solid red'; // Подсвечиваем поле ввода красным
    }
});   

const deleteTask = (index) => {
  tasks.splice(index, 1);
  showAllTasks ();
}
let box_update = document.querySelector('.box_update');
const updateTask = (index) =>{
  box_update.classList.remove('close');
  box_update.classList.add('open');

  box_update.innerHTML = 
  `<p>Input new text</p>
  <input type='text' id = 'new_value' value=${tasks[index].name}'/>
  <div>
    <button class='button' onclick='updateTaskName(${index}, 
document.getElementById("new_value").value)'>update</button>
    <button class='button' onclick='closeTask()'>cancel</button>
  </div>
  `;
}

const toggleTaskStatus = (index) => {
    tasks[index].isDone = !tasks[index].isDone;
    updateTaskOrder(); 
    };
    
    const updateTaskOrder = () => {
    tasks.sort((a, b) => (a.isDone && !b.isDone ? 1 : -1));
    showAllTasks();
    
    tasks.forEach((task, index) => {
    const taskElement = document.getElementById(index.toString());
    const taskText = taskElement.querySelector('.task_text');
    
    if (task.isDone) {
    taskText.classList.add('done');
    } else {
    taskText.classList.remove('done');
    }
    });
};
showAllTasks();

const closeTask = () => {
  document.querySelector('.box_update').classList.remove('open');
  document.querySelector('.box_update').classList.add('close');
}

const updateTaskName = (index, new_value) => {
    let inputField = document.getElementById('new_value');

  if (new_value.trim() === ''){
    inputField.style.border = '2px solid red';
    return;
  }
  inputField.style.borer = '';
  let new_tasks = [
    ...tasks.slice(0, index),
    {
      "name": new_value,
      "isDone": tasks[index].isDone
    },
    ...tasks.slice(index + 1)
  ];
  tasks = new_tasks;
  closeTask();
  showAllTasks();
}
const updateLocalStorage = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}