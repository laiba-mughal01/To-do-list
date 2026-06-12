$(document).ready(function(){

    let count = 0;

    $("#addTask").click(function(){

        let task = $("#taskInput").val();
        let date = $("#taskDate").val();

        if(task === "" || date === ""){
            alert("Please enter a task and date");
            return;
        }

        $("#taskList").append(`
            <li>
            <div>
                <span class="task-text">${task}</span>
                <br> <small>Date: ${date}</small>
                </div>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>

            </li>
        `);

        count++;
        $("#count").text(count);

        $("#taskInput").val("");
        $("#status").text("Task Added Successfully!").fadeIn().delay(1000).fadeOut();
    });

    $(document).on("click", ".edit-btn", function(){
       let currentTask = $(this).closest("li").find(".task-text").text();
       let updatedTask = prompt("Edit Task", currentTask);

    if(updatedTask && updatedTask.trim() !== ""){

        $(this)
        .closest("li")
        .find(".task-text")
        .text(updatedTask);
    }
       });

    $(document).on("click", ".task-text", function(){
        $(this).toggleClass("completed");
    });

    $(document).on("click", ".delete-btn", function(){

        $(this).parent().remove();

        count--;
        $("#count").text(count); 
    });

});

