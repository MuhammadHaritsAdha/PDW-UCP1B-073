// DATA
let members = JSON.parse(localStorage.getItem("members")) || [
  { nama: "Budi", email: "budi@email.com", minat: "Web Dev" },
  { nama: "Siti", email: "siti@email.com", minat: "AI" }
];

// LOAD TABLE
function loadTable() {
  let table = document.getElementById("memberTable");
  if (!table) return;

  table.innerHTML = "";

  members.forEach(m => {
    table.innerHTML += `
      <tr>
        <td>${m.nama}</td>
        <td>${m.email}</td>
        <td>${m.minat}</td>
      </tr>
    `;
  });
}

// FORM
let form = document.getElementById("memberForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let minat = document.getElementById("minat").value;

    if (!nama || !email) {
      alert("Isi semua field!");
      return;
    }

    members.push({ nama, email, minat });
    localStorage.setItem("members", JSON.stringify(members));

    alert("Berhasil ditambahkan!");
    form.reset();
  });
}

// ===== GAMBAR =====
let gambarList = [
  "images/coding1.jpg",
  "images/coding2.jpg",
  "images/coding3.jpg",
  "images/coding4.jpg"
];

let infoList = [
  "Photo by Ilya Pavlov on Unsplash",
  "Photo by Chris Ried on Unsplash",
  "Photo by Kevin Ku on Unsplash",
  "Photo by Mohammad Rahmani on Unsplash"
];

let indexGambar = 0;

function gantiGambar() {
  indexGambar = (indexGambar + 1) % gambarList.length;
  document.getElementById("gambar").src = gambarList[indexGambar];
}

function infoGambar() {
  alert(infoList[indexGambar]);
}

// AUDIO SLIDER
let audio = document.getElementById("audio");
let seekBar = document.getElementById("seekBar");
let timeDisplay = document.getElementById("time");

// Play & Pause
function playAudio() {
  audio.play();
}

function pauseAudio() {
  audio.pause();
}

// Update progress bar + waktu
if (audio && seekBar) {
  audio.addEventListener("timeupdate", function () {
    let progress = (audio.currentTime / audio.duration) * 100;
    seekBar.value = progress || 0;

    // Format waktu
    let current = formatTime(audio.currentTime);
    let total = formatTime(audio.duration);

    if (timeDisplay) {
      timeDisplay.innerText = `${current} / ${total}`;
    }
  });

  // Geser slider
  seekBar.addEventListener("input", function () {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  });
}

// Format waktu mm:ss
function formatTime(sec) {
  if (!sec) return "0:00";
  let minutes = Math.floor(sec / 60);
  let seconds = Math.floor(sec % 60);
  return minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);
}

// RUN
loadTable();