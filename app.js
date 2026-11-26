const SONA_DATA = [
  {
    id: "beabadoobee",
    artist: "Beabadoobee",
    genre: "Indie Rock / Alt-Pop",
    profileImage: "https://i.scdn.co/image/ab6761610000e5eb8724b689605796e605b6b439",
    bio: "Born in Iloilo City and raised in London, Beabadoobee (Beatrice Laus) blends 90s alt-rock nostalgia with intimate bedroom-pop songwriting. Her sophomore studio album Beatopia explores a whimsical, deeply personal world she first imagined as a child.",
    streaming: {
      spotify: "https://open.spotify.com/artist/35l9BRT7MXmM8bv2WDQiyB",
      youtubeMusic: "https://music.youtube.com/search?q=Beabadoobee",
      appleMusic: "https://music.apple.com/us/artist/beabadoobee/1439205729"
    },
    album: {
      title: "Beatopia",
      year: "2022",
      albumImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKZ6DtzqssCALhJTYbQDr1kBPijABdKdw86CfFYFPmXQ&s=10",
      tracks: [
        { title: "See You Soon", duration: "3:26", audio: "audio/beabadoobee - See You Soon (Official Video).mp3" },
        { title: "The Perfect Pair", duration: "2:57", audio: "audio/beabadoobee - the perfect pair (Official Audio).mp3" },
        { title: "Lovesong", duration: "4:05", audio: "audio/beabadoobee - Lovesong (Lyrics).mp3" }
      ]
    }
  },
  {
    id: "the-marias",
    artist: "The Marías",
    genre: "Psychedelic Soul / Dream Pop",
    profileImage: "https://i.scdn.co/image/ab6761610000e5ebaf586afa2b397f1288683a76",
    bio: "Led by Puerto Rican-born, Atlanta-raised vocalist María Zardoya and drummer Josh Conway, The Marías craft hypnotic, bilingual dream-pop steeped in jazz percussion, velvet basslines, and nocturnal cinema.",
    streaming: {
      spotify: "https://open.spotify.com/artist/2sSGPbdZJkaSE2AbcGOACx",
      youtubeMusic: "https://music.youtube.com/search?q=The+Marias",
      appleMusic: "https://music.apple.com/us/artist/the-mar%C3%ADas/1319194095"
    },
    album: {
      title: "Submarine",
      year: "2024",
      albumImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5g90lI7XWWTevo_fO77ylpqOfHCY_mt65TFt4nWISIA&s=10",
      tracks: [
        { title: "Run Your Mouth", duration: "2:40", audio: "audio/The Marías - Run Your Mouth.mp3" },
        { title: "No One Noticed", duration: "3:56", audio: "audio/The Marías - No One Noticed (Visualizer).mp3" },
        { title: "Sienna", duration: "3:44", audio: "audio/The Marías - Sienna (Visualizer).mp3" }
      ]
    }
  },
  {
    id: "laufey",
    artist: "Laufey",
    genre: "Jazz Pop / Chamber Classical",
    profileImage: "https://i.scdn.co/image/ab6761610000e5ebc751deb23ed62e7cadfb669a",
    bio: "Icelandic-Chinese singer, multi-instrumentalist, and composer Laufey bridges classic jazz standards and orchestral strings with modern stories of young adulthood, romance, and self-reflection.",
    streaming: {
      spotify: "https://open.spotify.com/artist/7gW0r5CkdEUMm42w9XpyZO",
      youtubeMusic: "https://music.youtube.com/search?q=Laufey",
      appleMusic: "https://music.apple.com/us/artist/laufey/1506439674"
    },
    album: {
      title: "A Matter of Time",
      year: "2025",
      albumImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIXcsNMIuZlTNqObONIxLDoXv4DpMHsmjj4JHDctzBkw&s",
      tracks: [
        { title: "Lover Girl", duration: "2:44", audio: "audio/Laufey - Lover Girl (Official Music Video).mp3" },
        { title: "Snow White", duration: "3:13", audio: "audio/Laufey - Snow White (Official Music Video).mp3" },
        { title: "Too Little, Too Late", duration: "3:53", audio: "audio/Laufey - Too Little Too Late (Official Lyric Video with Chords).mp3" }
      ]
    }
  }
];

let currentAlbumIndex = 0;
let currentTrackIndex = 0;
let loadedAudioPath = "";
let isPlaying = false;
let isSeeking = false;
let lastVolume = 1;

const albumGrid = document.getElementById("album-grid");
const artistGrid = document.getElementById("artist-grid");
const tracklistEl = document.getElementById("tracklist");
const audioPlayer = document.getElementById("audio-player");
const activeVinyl = document.getElementById("active-vinyl");
const playPauseBtn = document.getElementById("play-pause-btn");
const audioStatus = document.getElementById("audio-status");

const seekSlider = document.getElementById("seek-slider");
const currentTimeEl = document.getElementById("current-time");
const totalDurationEl = document.getElementById("total-duration");
const volumeSlider = document.getElementById("volume-slider");
const muteBtn = document.getElementById("mute-btn");
const volIcon = document.getElementById("vol-icon");

function makePlaceholder(title, subtitle) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500">
    <rect width="100%" height="100%" fill="#161616"/>
    <circle cx="250" cy="250" r="170" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.25"/>
    <text x="50%" y="48%" fill="#ffffff" font-family="Arial" font-size="26" font-weight="bold" text-anchor="middle">${title}</text>
    <text x="50%" y="56%" fill="#8e8e8e" font-family="Arial" font-size="16" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function updateSliderFill(slider, percent) {
  const clamped = Math.max(0, Math.min(100, percent));
  slider.style.background = `linear-gradient(to right, var(--text) ${clamped}%, var(--border) ${clamped}%)`;
}

function renderAlbums() {
  albumGrid.innerHTML = "";

  SONA_DATA.forEach((entry, index) => {
    const card = document.createElement("article");
    card.className = `album-card ${index === currentAlbumIndex ? "active" : ""}`;
    const fallbackCover = makePlaceholder(entry.album.title, entry.artist);

    card.innerHTML = `
      <div class="sleeve-wrapper">
        <img
          src="${entry.album.albumImage}"
          onerror="this.onerror=null;this.src='${fallbackCover}';"
          alt="${entry.album.title} album sleeve"
          class="album-cover"
        />
        <div class="peeking-vinyl"></div>
      </div>
      <div class="album-meta">
        <p class="album-artist-tag">${entry.artist}</p>
        <h3>${entry.album.title}</h3>
        <p class="album-sub">${entry.album.year} &bull; ${entry.album.tracks.length}-Track Preview</p>
      </div>
      <button type="button" class="primary-btn small full-width">PREVIEW SONGS</button>
    `;

    card.addEventListener("click", () => {
      selectAlbum(index, true);
      document.getElementById("player-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    albumGrid.appendChild(card);
  });
}

function selectAlbum(albumIndex, autoPlay = false) {
  currentAlbumIndex = albumIndex;
  currentTrackIndex = 0;
  renderAlbums();

  const entry = SONA_DATA[albumIndex];
  const fallbackCover = makePlaceholder(entry.album.title, entry.artist);

  document.getElementById("panel-artist-name").textContent = entry.artist;
  document.getElementById("panel-album-title").textContent = entry.album.title;
  document.getElementById("panel-album-meta").textContent = `${entry.album.year} • ${entry.album.tracks.length}-Track Preview`;

  const coverImg = document.getElementById("player-cover-img");
  coverImg.onerror = () => { coverImg.src = fallbackCover; };
  coverImg.src = entry.album.albumImage;

  loadedAudioPath = entry.album.tracks[0].audio;
  audioPlayer.src = loadedAudioPath;
  seekSlider.value = 0;
  updateSliderFill(seekSlider, 0);
  currentTimeEl.textContent = "0:00";
  totalDurationEl.textContent = entry.album.tracks[0].duration;

  renderTracklist();

  if (autoPlay) {
    playTrack(0);
  } else {
    pauseAudio();
    audioStatus.textContent = "Ready";
  }
}

function renderTracklist() {
  const tracks = SONA_DATA[currentAlbumIndex].album.tracks;
  tracklistEl.innerHTML = "";

  tracks.forEach((track, idx) => {
    const li = document.createElement("li");
    li.className = `track-item ${idx === currentTrackIndex && isPlaying ? "playing" : ""}`;
    const num = String(idx + 1).padStart(2, "0");

    li.innerHTML = `
      <span><span class="track-num">${num}</span> ${track.title}</span>
      <span class="track-duration">${track.duration}</span>
    `;

    li.addEventListener("click", () => playTrack(idx));
    tracklistEl.appendChild(li);
  });
}

function playTrack(trackIndex) {
  const entry = SONA_DATA[currentAlbumIndex];
  const track = entry.album.tracks[trackIndex];
  const isNewTrack = loadedAudioPath !== track.audio;

  currentTrackIndex = trackIndex;
  document.getElementById("now-playing-label").textContent = `Previewing: ${track.title}`;
  totalDurationEl.textContent = track.duration;

  if (isNewTrack) {
    loadedAudioPath = track.audio;
    audioPlayer.src = track.audio;
    seekSlider.value = 0;
    updateSliderFill(seekSlider, 0);
    currentTimeEl.textContent = "0:00";
  }

  audioPlayer.play()
    .then(() => {
      isPlaying = true;
      activeVinyl.classList.add("spinning");
      playPauseBtn.textContent = "PAUSE";
      audioStatus.textContent = "Playing";
      renderTracklist();
    })
    .catch(() => {
      isPlaying = false;
      activeVinyl.classList.remove("spinning");
      playPauseBtn.textContent = "PLAY";
      audioStatus.textContent = `Missing file: ${track.audio}`;
      renderTracklist();
    });
}

function pauseAudio() {
  isPlaying = false;
  audioPlayer.pause();
  activeVinyl.classList.remove("spinning");
  playPauseBtn.textContent = "PLAY";
  audioStatus.textContent = "Paused";
  renderTracklist();
}

audioPlayer.addEventListener("loadedmetadata", () => {
  if (Number.isFinite(audioPlayer.duration)) {
    totalDurationEl.textContent = formatTime(audioPlayer.duration);
  }
});

audioPlayer.addEventListener("timeupdate", () => {
  if (!isSeeking && Number.isFinite(audioPlayer.duration) && audioPlayer.duration > 0) {
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    seekSlider.value = percent;
    updateSliderFill(seekSlider, percent);
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  }
});

seekSlider.addEventListener("mousedown", () => { isSeeking = true; });
seekSlider.addEventListener("touchstart", () => { isSeeking = true; }, { passive: true });

seekSlider.addEventListener("input", () => {
  const percent = Number(seekSlider.value);
  updateSliderFill(seekSlider, percent);
  if (Number.isFinite(audioPlayer.duration)) {
    currentTimeEl.textContent = formatTime((percent / 100) * audioPlayer.duration);
  }
});

seekSlider.addEventListener("change", () => {
  if (Number.isFinite(audioPlayer.duration)) {
    audioPlayer.currentTime = (Number(seekSlider.value) / 100) * audioPlayer.duration;
  }
  isSeeking = false;
});

function updateVolumeUI() {
  const isMuted = audioPlayer.muted || audioPlayer.volume === 0;
  const displayVol = isMuted ? 0 : audioPlayer.volume;

  volumeSlider.value = displayVol;
  updateSliderFill(volumeSlider, displayVol * 100);

  volIcon.innerHTML = isMuted
    ? `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
       <line x1="23" y1="9" x2="17" y2="15"></line>
       <line x1="17" y1="9" x2="23" y2="15"></line>`
    : `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
       <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
       <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>`;
}

volumeSlider.addEventListener("input", () => {
  const newVol = Number(volumeSlider.value);
  audioPlayer.volume = newVol;
  audioPlayer.muted = newVol === 0;
  if (newVol > 0) lastVolume = newVol;
  updateVolumeUI();
});

muteBtn.addEventListener("click", () => {
  if (audioPlayer.muted || audioPlayer.volume === 0) {
    audioPlayer.muted = false;
    audioPlayer.volume = lastVolume > 0 ? lastVolume : 0.75;
  } else {
    lastVolume = audioPlayer.volume;
    audioPlayer.muted = true;
  }
  updateVolumeUI();
});

audioPlayer.addEventListener("ended", () => {
  const total = SONA_DATA[currentAlbumIndex].album.tracks.length;
  playTrack((currentTrackIndex + 1) % total);
});

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseAudio();
  } else {
    playTrack(currentTrackIndex);
  }
});

document.getElementById("prev-btn").addEventListener("click", () => {
  const total = SONA_DATA[currentAlbumIndex].album.tracks.length;
  playTrack((currentTrackIndex - 1 + total) % total);
});

document.getElementById("next-btn").addEventListener("click", () => {
  const total = SONA_DATA[currentAlbumIndex].album.tracks.length;
  playTrack((currentTrackIndex + 1) % total);
});

function renderArtists() {
  artistGrid.innerHTML = "";

  SONA_DATA.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "artist-card";
    const fallbackPhoto = makePlaceholder(entry.artist, entry.genre);

    card.innerHTML = `
      <div>
        <img
          src="${entry.profileImage}"
          onerror="this.onerror=null;this.src='${fallbackPhoto}';"
          alt="${entry.artist}"
          class="artist-photo"
        />
        <h3>${entry.artist}</h3>
        <p class="artist-genre">${entry.genre}</p>
      </div>
      <button class="primary-btn small full-width view-details-btn">VIEW DETAILS</button>
    `;

    card.querySelector(".view-details-btn").addEventListener("click", () => openArtistModal(entry));
    artistGrid.appendChild(card);
  });
}

function openArtistModal(entry) {
  const modal = document.getElementById("artist-modal");
  const fallbackPhoto = makePlaceholder(entry.artist, entry.genre);

  const imgEl = document.getElementById("modal-artist-img");
  imgEl.onerror = () => { imgEl.src = fallbackPhoto; };
  imgEl.src = entry.profileImage;

  document.getElementById("modal-artist-genre").textContent = entry.genre;
  document.getElementById("modal-artist-name").textContent = entry.artist;
  document.getElementById("modal-artist-bio").textContent = entry.bio;

  document.getElementById("modal-streaming-links").innerHTML = `
    <a href="${entry.streaming.spotify}" target="_blank" rel="noopener" class="stream-link">SPOTIFY &#8599;</a>
    <a href="${entry.streaming.youtubeMusic}" target="_blank" rel="noopener" class="stream-link">YOUTUBE MUSIC &#8599;</a>
    <a href="${entry.streaming.appleMusic}" target="_blank" rel="noopener" class="stream-link">APPLE MUSIC &#8599;</a>
  `;

  modal.classList.remove("hidden");
}

document.getElementById("close-modal-btn").addEventListener("click", () => {
  document.getElementById("artist-modal").classList.add("hidden");
});

document.getElementById("artist-modal").addEventListener("click", (e) => {
  if (e.target.id === "artist-modal") {
    e.currentTarget.classList.add("hidden");
  }
});

const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "DARK MODE" : "LIGHT MODE";
});

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("sender-name").value.trim();
  document.getElementById("form-feedback").textContent = `Thank you, ${name}! Your note has been sent to Sona.`;
  e.target.reset();
});

renderAlbums();
renderArtists();
selectAlbum(0, false);
updateVolumeUI();