const API = "http://localhost:3000/api/notes";

let allNotes = [];

// LOAD DATA
function loadNotes() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            allNotes = data;
            renderNotes(data);
        });
}

// RENDER NOTES
function renderNotes(data) {
    let html = "";

    data.forEach(note => {
        html += `
      <div class="note">
        <div class="note-title">${note.judul}</div>
        <div>${note.isi}</div>
        <div class="note-date">${new Date(note.tanggal_dibuat).toLocaleString()}</div>

        <div class="actions">
          <button class="btn-edit" onclick="edit(${note.id}, \`${note.judul}\`, \`${note.isi}\`)">Edit</button>
          <button class="btn-delete" onclick="hapus(${note.id})">Hapus</button>
        </div>
      </div>
    `;
    });

    document.getElementById("list").innerHTML = html;
}

// SEARCH FEATURE
function searchNotes() {
    const keyword = document.getElementById("search").value.toLowerCase();

    const filtered = allNotes.filter(note =>
        note.judul.toLowerCase().includes(keyword) ||
        note.isi.toLowerCase().includes(keyword)
    );

    renderNotes(filtered);
}

// SIMPAN (INSERT / UPDATE)
function simpan() {
    const id = document.getElementById("id").value;
    const judul = document.getElementById("judul").value;
    const isi = document.getElementById("isi").value;

    if (!judul || !isi) {
        alert("Judul dan isi wajib diisi!");
        return;
    }

    if (id) {
        fetch(API + "/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ judul, isi })
        }).then(() => reset());
    } else {
        fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ judul, isi })
        }).then(() => reset());
    }
}

// EDIT
function edit(id, judul, isi) {
    document.getElementById("id").value = id;
    document.getElementById("judul").value = judul;
    document.getElementById("isi").value = isi;
}

// DELETE
function hapus(id) {
    if (confirm("Yakin hapus?")) {
        fetch(API + "/" + id, { method: "DELETE" })
            .then(() => loadNotes());
    }
}

// RESET FORM
function reset() {
    document.getElementById("id").value = "";
    document.getElementById("judul").value = "";
    document.getElementById("isi").value = "";
    loadNotes();
}

// INIT
loadNotes();