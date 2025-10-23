const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");


// Function to add a new task to the list
function addTask() {

    // Check if the input field is empty
    if(inputBox.value === '') {
        alert ("Input field can't be empty")
    }
    else {
        // Create a new <li> element
        let li = document.createElement("li");

        // Set the text of the <li> to whatever was typed
        li.innerHTML = inputBox.value;

        // Add the new <li> to the list container
        listContainer.appendChild(li);


        // Create a <span> element for the delete (×) button
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);  // Add the <span> inside the <li>

    }

    // Clear the input field after adding the task
    inputBox.value = "";
    saveData() //saved updated content in the browser
}

listContainer.addEventListener("click", function(e) {

    // If an <li> is clicked, toggle the "checked" class (mark as complete/incomplete)
    if(e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData()

    } 

     // If the <span> (×) is clicked, remove the entire <li>
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
        saveData()
    }
}, false)


// Save the current list content into the browser's local storage
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML); 
}


// Load saved tasks from local storage and display them
function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

// Call showTask() immediately so tasks appear when the page is loaded/refreshed
showTask()
