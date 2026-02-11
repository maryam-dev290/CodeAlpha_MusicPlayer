const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

/* 6 Online Songs Playlist */
const songs = [
  { title: "Song 1 - Relaxing Piano", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Song 2 - Chill Beats", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Song 3 - Soft Instrumental", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
  { title: "Song 4 - Energy Music", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
  { title: "Song 5 - Calm Melody", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
  { title: "Song 6 - Relax Vibes", artist: "SoundHelix", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
];

let songIndex = 0;

/* Load Song */
function loadSong(song) {
  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.src;
  highlightSong();
}

/* Play Song */
function playSong() {
  audio.play();
  playBtn.innerText = "⏸";
}

/* Pause Song */
function pauseSong() {
  audio.pause();
  playBtn.innerText = "▶";
}

/* Toggle Play */
playBtn.addEventListener("click", () => {
  if (audio.paused) playSong();
  else pauseSong();
});

/* Next Song */
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

/* Prev Song */
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

/* Progress Update */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;

  let currentMin = Math.floor(audio.currentTime / 60);
  let currentSec = Math.floor(audio.currentTime % 60);

  let durationMin = Math.floor(audio.duration / 60);
  let durationSec = Math.floor(audio.duration % 60);

  if (currentSec < 10) currentSec = "0" + currentSec;
  if (durationSec < 10) durationSec = "0" + durationSec;

  currentTimeEl.innerText = `${currentMin}:${currentSec}`;
  durationEl.innerText = `${durationMin}:${durationSec}`;
});

/* Seek */
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Volume */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Autoplay Next */
audio.addEventListener("ended", nextSong);

/* Playlist Show */
function showPlaylist() {
  playlistEl.innerHTML = "";

  songs.forEach((song, index) => {
    let li = document.createElement("li");
    li.innerText = song.title;

    li.addEventListener("click", () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
    });

    playlistEl.appendChild(li);
  });
}

/* Highlight Current Song */
function highlightSong() {
  let items = document.querySelectorAll("#playlist li");
  items.forEach((li, index) => {
    li.classList.toggle("active-song", index === songIndex);
  });
}

/* Start */
loadSong(songs[songIndex]);
showPlaylist();
