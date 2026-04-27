const noteInput = document.getElementById('note_text');
const savebtn = document.getElementById('save_btn');
const notesList = document.getElementById('notes_list'); 

function loadNotes() {

    const notes = JSON.parse(
        localStorage.getItem("notes")
    ) || [];

    notesList.innerHTML = "";

    notes.forEach(function(note) {

        const div = document.createElement("div");

        div.classList.add("note");

        div.textContent = note;

        notesList.appendChild(div);

    });

}
savebtn.addEventListener("click", function() {

    const noteText = noteInput.value;

    if (noteText === "") {

        alert("Please write a note");

        return;

    }

    const notes = JSON.parse(
        localStorage.getItem("notes")
    ) || [];

    notes.push(noteText);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    noteInput.value = "";

    loadNotes();

});