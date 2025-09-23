
$("#sendButton").click(function () {
    var taskValue = $(".taskInput").val();

    if (taskValue.length == 0) {

        $("").removeClass('d-none');

        setTimeout(() => {
            $("").addClass('d-none');
        }, 2000);
        $.notify("Agrega un nombre", "warn");
    } else {

        var tasksValues = [localStorage.getItem('tasks')]
        tasksValues.push(taskValue)
        localStorage.setItem('tasks', tasksValues);
        renderListTasks()
        $.notify("Tarea guardada correctamente", "success");
    }
});


function removeItem(index) {
    alert(index);
    //Elim
    var listasks = localStorage.getItem('tasks').split(',')
    listasks.splice(index, 1)
    localStorage.removeItem('tasks')
    localStorage.setItem('tasks', listasks)

    renderListTasks()
    $.notify("Tarea eliminada", "error");
}

function renderListTasks() {

    var listasks = localStorage.getItem('tasks').split(',')


    var htmlList = "<ul class='text-right'>";
    listasks.forEach(function (task, index) {
        console.log(index)
        htmlList += "<li>" + task;
        htmlList += "<button type='button'  class='btn btn-se btn-danger' onclick='removeItem(" + index + ")'>Eliminar</button>";
        htmlList += "</li>";
    });
    htmlList += "</ul>";

    $("#listContainer").html(htmlList)

}