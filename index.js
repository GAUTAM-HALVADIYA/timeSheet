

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
        $("#logProject").append(`<option value="${project}">${project}</option>`);      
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


// $("#apply").on("click", function () {
    
//     let to = $("#to").val();
//     let from = $("#from").val();



//     if (!from || !to || to > from) {
//         alert("Please enter a valid date range");
//         return;
//     } else {
//         console.log("Date range is valid:", from, "to", to);
//     }


// });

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
    console.log(typeof(date))
    logs.push({
        t_id: taskId,
        date,
        time,
    })

    localStorage.setItem("logs", JSON.stringify(logs))

    $(".logclose").click();
});

$(".modal-content").on("click", ".logclose", function () {
    
    $(".log").val("");

    $("#logTask").empty().append(`<option value="" selected disabled>Select Task</option>`)
});

$("#apply").on("click", function () {

    let from = $("#to").val();
    let to = $("#from").val();

    if (!from || !to) {
        alert("Select dates");
        return;
    }

    if (from > to) {
        alert("Invalid date range");
        return;
    }

    printTable(from, to);
});

// printTable()
function printTable(from, to){

    let startDate = new Date(from); 
    let endDate = new Date(to);
    let current = new Date(startDate)


    let days = []

    while(current <= endDate)
    {
        days.push(current.toISOString().split("T")[0])
        current.setDate(current.getDate() + 1);
    }

    let html = ``

    html += `<table class="table table-primary">
            <thead>
                <tr>
                    <th scope="col">Projects</th>
                    <th scope="col">Tasks</th>`;

                    days.forEach(element => {
                        html += `<th scope="col">${element}</th>`
                    });

    html += `<th scope="col">Total</th>
                </tr>
            </thead>
            <tbody>`

    let grandTotal = 0;
    let footerTotals = []

    days.forEach((element, index) => {
        footerTotals[index] = 0
    });


    tasks.forEach(element => {
                
        html +=    `<tr class="">`

        projects.forEach(ele => {
            if(ele.p_id == element.p_id)
            {
                 html+= `<td>${ele.name}</td>
                <td>${element.name}</td>`
            }
        });

        let rowTotal = 0

        days.forEach((day, index) => {
            
            let log =  logs.find(log => {
                
                return log.t_id == element.t_id && log.date == day

            });
            let totalMinutes = 0
            if(log)
            {
                let time = log.time.split(":")
             
                totalMinutes = Number(time[0] ) * 60 + Number(time[1])
                
                rowTotal += totalMinutes
            }
            footerTotals[index] += totalMinutes
           html+=  `<td>${log ? log.time : "00:00"}</td>`
        });
        grandTotal += rowTotal
        let hour = Math.floor(rowTotal / 60)
        let minute = Math.floor(rowTotal % 60)
        html += `<td>${hour + ":"  + minute}</td>`
        html+= `</tr>`
    });
            
           html+=  `</tbody>
            <tfoot class="table-secondary">
                <tr>
                <td colspan="2">TOTAL</td>`


        footerTotals.forEach(footer => {
            console.log(footer);
            let h = Math.floor(footer / 60)
            let m = Math.floor(footer % 60)

            html += `<td >${h + ":"  + m}</td>`
        });


        let hour = Math.floor(grandTotal / 60)
        let minute = Math.floor(grandTotal % 60)

                html += `<td class="table-danger">${hour + ":"  + minute}</td>
                </tr>
            </tfoot>
        </table>`

    $("#timeSheet").html(html); 
}


// function printTable(from, to) {

//     let startDate = new Date(from);
//     let endDate = new Date(to);

//     let dates = [];

//     let current = new Date(startDate);

//     while (current <= endDate) {

//         dates.push(
//             new Date(current).toISOString().split("T")[0]
//         );

//         current.setDate(current.getDate() + 1);
//     }

//     let html = `
    
//     <table class="table table-bordered">
    
//         <thead>
//             <tr>
//                 <th>Project</th>
//                 <th>Task</th>
//     `;

//     dates.forEach(date => {

//         let formatDate = new Date(date).toLocaleDateString("en-GB", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric"
//         });

//         html += `<th>${formatDate}</th>`;
//     });

//     html += `<th>Total</th></tr></thead><tbody>`;



//     // FOOTER TOTALS

//     let footerTotals = [];

//     for(let i = 0; i < dates.length; i++){
//         footerTotals[i] = 0;
//     }

//     let grandTotal = 0;



//     // TASK LOOP

//     tasks.forEach(task => {

//         let project = projects.find(p => p.p_id == task.p_id);

//         html += `
//         <tr>
//             <td>${project.name}</td>
//             <td>${task.name}</td>
//         `;

//         let rowTotal = 0;

//         dates.forEach((date, index) => {

//             let log = logs.find(l =>
//                 l.t_id == task.t_id &&
//                 l.date == date
//             );

//             let time = log ? log.time : "00:00";

//             html += `<td>${time}</td>`;



//             // TOTAL CALCULATION

//             let parts = time.split(":");

//             let mins =
//                 parseInt(parts[0]) * 60 +
//                 parseInt(parts[1]);

//             rowTotal += mins;

//             footerTotals[index] += mins;
//         });



//         // ROW TOTAL

//         grandTotal += rowTotal;

//         let rh = Math.floor(rowTotal / 60)
//             .toString()
//             .padStart(2, "0");

//         let rm = (rowTotal % 60)
//             .toString()
//             .padStart(2, "0");

//         html += `<td>${rh}:${rm}</td></tr>`;
//     });



//     // FOOTER

//     html += `
//     </tbody>

//     <tfoot>
//         <tr class="table-dark">
//             <th colspan="2">TOTAL</th>
//     `;


//     footerTotals.forEach(total => {

//         let h = Math.floor(total / 60)
//             .toString()
//             .padStart(2, "0");

//         let m = (total % 60)
//             .toString()
//             .padStart(2, "0");

//         html += `<th>${h}:${m}</th>`;
//     });



//     let gh = Math.floor(grandTotal / 60)
//         .toString()
//         .padStart(2, "0");

//     let gm = (grandTotal % 60)
//         .toString()
//         .padStart(2, "0");

//     html += `<th>${gh}:${gm}</th>`;

//     html += `
//         </tr>
//     </tfoot>

//     </table>
//     `;

//     $("#timeSheet").html(html);
// }
