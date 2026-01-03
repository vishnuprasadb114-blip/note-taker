import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc } 
from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const notesList = document.getElementById("notesList");

function addNote() {
    const title = noteTitle.value;
    const content = noteContent.value;

    addDoc(collection(db, "notes"), {
        title: title,
        content: content
    });

    noteTitle.value = "";
    noteContent.value = "";
}

onSnapshot(collection(db, "notes"), (snapshot) => {
    notesList.innerHTML = "";
    snapshot.forEach((docSnap) => {
        const note = docSnap.data();
        notesList.innerHTML += `
            <li>
                <b>${note.title}</b><br>