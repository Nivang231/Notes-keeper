console.log('Namaste');

const notesList = document.getElementById('notesList');
const addNoteBtn = document.getElementById('addNoteBtn');
const noteText = document.getElementById('noteText');

// Some pastel colors
const colors = [
  "#FFEB99", "#FFB6C1", "#B0E0E6", "#C1FFC1",
  "#FFD580", "#E6E6FA", "#FFDAC1", "#B5EAD7",
  "#E2F0CB", "#C7CEEA"
];

// Random small rotation for sticky look
function randomRotation() {
  const deg = Math.floor(Math.random() * 10) - 5;
  return `${deg}deg`;
}

// Fetch notes
async function fetchNotes() {
  const res = await fetch('/notes');
  const notes = await res.json();
  renderNotes(notes);
}

// Render notes
function renderNotes(notes) {
  notesList.innerHTML = '';
  notes.forEach((note, index) => {
    const div = document.createElement('div');
    div.className = 'note-card';
    div.style.background = colors[Math.floor(Math.random() * colors.length)];
    div.style.setProperty('--rotation', randomRotation());

    div.innerHTML = `
      <p>${note}</p>
      <button onclick="deleteNote(${index})">X</button>
    `;
    notesList.appendChild(div);
  });
}

// Add new note
addNoteBtn.addEventListener('click', async () => {
  const text = noteText.value.trim();
  if (!text) return alert('Note cannot be empty!');

  await fetch('/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  noteText.value = '';
  fetchNotes();
});

// Delete note
async function deleteNote(index) {
  await fetch(`/notes/${index}`, { method: 'DELETE' });
  fetchNotes();
}

// Load all on start
fetchNotes();
