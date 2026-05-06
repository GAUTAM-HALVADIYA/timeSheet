

let projects = JSON.parse(localStorage.getItem("projects")) || []
let tasks = JSON.parse(localStorage.getItem("tasks")) || []
let logs = JSON.parse(localStorage.getItem("logs")) || []

listPrint()
$("#adds").on("click", function () {
    let project = $("#project").val();
    let exists = projects.some(item => item.name === project);
    if(exists){
        alert("already exist")
        return

    }
    else{
        $("#project-list").append(`<li class="list-group-item">${project}</li>`);
        $("#project-drop").append(`<option value="${project}">${project}</option>`);
        $("#logProject").append(`<option value="${element.name}">${element.name}</option>`);
        projects.push({
            p_id: Date.now(),
            name: project,
        }) 

        localStorage.setItem("projects", JSON.stringify(projects))

    }
});
$("#taskAdd").on("click", function () {
    let task = $("#task").val();
    let selectedproject  = $("#project-drop").val();

    if(!selectedproject || task.trim() === "")
        return

    let projectId = projects.find(element => element.name == selectedproject).p_id



    let exists = tasks.some(item => {
        if(item.p_id == projectId)
            return item.name == task
        else
            return false
    });
    if(exists){
        alert("already exist")
        return

    }
    else{
        $("#task-list").append(`<li class="list-group-item">${task}(${selectedproject})</li>`);
       
        tasks.push({
            t_id: Date.now(),
            p_id: projectId,
            name: task,
        }) 

        localStorage.setItem("tasks", JSON.stringify(tasks))

    }
});

function listPrint(){

    let html = ``
    projects.forEach(element => {
        html += `<li class="list-group-item">${element.name}</li>`
        $("#project-drop").append(`<option value="${element.name}">${element.name}</option>`);
        $("#logProject").append(`<option value="${element.name}">${element.name}</option>`);
    });

    $("#project-list").html(html)

    html = ``

    tasks.forEach(element => {
        let id = element.p_id
        let pName = projects.find(ele => ele.p_id == id).name
        html += `<li class="list-group-item">${element.name}(${pName})</li>`
        
    });

    $("#task-list").html(html)


}


$("#apply").on("click", function () {
    
    let to = $("#to").val();
    let from = $("#from").val();



    if (!from || !to || to > from) {
        alert("Please enter a valid date range");
        return;
    } else {
        console.log("Date range is valid:", from, "to", to);
    }


});

$("#logProject").on("change", function () {

    $("#logTask").empty()
    let selectp = $(this).val()

    if(selectp == "")
        return

    let prId = projects.find(element => element.name == selectp).p_id;
    $("#logTask").append(`<option value="" selected disabled>Select Task</option>`)
    tasks.forEach(element => {
        if(element.p_id == prId)
            $("#logTask").append(`<option value="${element.name}">${element.name}</option>`);
    });

});

$("#logsave").on("click", function () {
    
    let project = $("#logProject").val()
    let task = $("#logTask").val()
    let date = $("#logdate").val()
    let time = $("#logtime").val().trim()

    if(!project || !task || !date || !time)
        return
    
    let taskId = tasks.find(ele => ele.name == task).t_id
    
    logs.push({
        t_id: taskId,
        date,
        time,
    })

    localStorage.setItem("logs", JSON.stringify(logs))

    $("#logclose").click();
});

$(".modal-content").on("click", "#logclose", "#logclose", function () {
    
    $(".log").val("");

    $("#logTask").empty().append(`<option value="" selected disabled>Select Task</option>`)
});

