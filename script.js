var dataBase = [];



function readTasks() {
  var table = document.getElementById("taskTable");
  table.innerHTML = "";

  for (var i = 0; i < dataBase.length; i=i+1) {
    var data = dataBase[i];
    table.innerHTML =table.innerHTML +
    `  <tr>
            <td>${data.fullName}</td>
            <td>${data.title}</td>
            <td>${data.description}</td>
            <td>${data.status}</td>
        </tr>
    `
     
  }
}
function CreateTask() {
  var task = {
    fullName: document.getElementById("username").value,
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    status: document.getElementById("status").value,
  };

  dataBase[dataBase.length] = task;
  readTasks();
}
