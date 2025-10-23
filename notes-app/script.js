// select the container where all  notes will be stored
const notesContainer = document.querySelector(".notes-container");

// Select the "Create note" button 
const createBtn = document.querySelector(".btn");

let notes = document.querySelectorAll(".input-box"); // select all notes (<p> with class "input-box")

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes();

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}



// When the create button is clicked → add a new note
createBtn.addEventListener("click", () => {

    // Create a new <p> element to act as the input-box(note)
    let inputBox = document.createElement("p");

    // Create an <img> element for the delete btn
    let img = document.createElement("img");
    
    // Add class name for css styling
    inputBox.className = "input-box";

    // make the <p> editable by the user, so the user can type in it
    inputBox.setAttribute("contenteditable", "true");

    img.src = "images/delete.png";  //sets the delete icon img src

    // Add the new note into the notes container
    // and attach the delete icon to it
    notesContainer.appendChild(inputBox).appendChild(img);
})


// Add an event listener on the notes container
// This listens for clicks inside the notes container
notesContainer.addEventListener("click", function(e) {

    // If the clicked element is an <img> (the delete button)
    if(e.target.tagName === "IMG") {

        // Remove the parent element (the whole note)
        e.target.parentElement.remove()

        updateStorage()  // Update localStorage after deleting the note
    } 
    else if (e.target.tagName === "P") {

        // Select all notes again (in case new ones were added)
        notes = document.querySelectorAll(".input-box");

         // Loop through each note
        notes.forEach(note => {

            // Add onkeyup event to detect typing on each note
            // This means: every time the user types (and releases a key),
            // the updateStorage() function will run
            //saving each notes in localStorage automatically

            note.onkeyup = function() {
                updateStorage();
            }
        })
    }

});

// Add a global event listener for any key pressed on the page
document.addEventListener("keydown", event => {

    // Check if the pressed key is the "Enter" key
    if(event.key === "Enter") {

        // Force the browser to insert a line break (<br>) 
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})
