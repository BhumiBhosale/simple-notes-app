const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const themeBtn = document.getElementById("themeBtn");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Display Notes
function displayNotes(){

    notesContainer.innerHTML = "";

    notes.forEach((note, index)=>{

        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");

        noteDiv.innerHTML = `
            <p>${note}</p>

            <button onclick="editNote(${index})">
                Edit
            </button>

            <button onclick="deleteNote(${index})">
                Delete
            </button>
        `;

        notesContainer.appendChild(noteDiv);
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}

// Add Note
addBtn.addEventListener("click", ()=>{

    const noteText = noteInput.value.trim();

    if(noteText === ""){
        alert("Please write something");
        return;
    }

    notes.push(noteText);

    noteInput.value = "";

    displayNotes();
});

// Delete Note
function deleteNote(index){

    notes.splice(index, 1);

    displayNotes();
}

// Edit Note
function editNote(index){

    const updatedNote = prompt(
        "Edit your note",
        notes[index]
    );

    if(updatedNote !== null){

        notes[index] = updatedNote;

        displayNotes();
    }
}

// Dark Mode
themeBtn.addEventListener("click", ()=>{

    document.body.classList.toggle("dark");
});

displayNotes();