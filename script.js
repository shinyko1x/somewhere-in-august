console.log("ATMOSPHERE JS WORKS");
// ========================================
// ATMOSPHERE
// ========================================


// ---------- PARTICLES ----------

const canvas = document.createElement("canvas");
canvas.id = "particles";

document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// количество частиц
const particleCount = 60;


// создаём частицы
for (let i = 0; i < particleCount; i++) {

    particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,

        size: Math.random() * 2 + 0.5,

        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,

        opacity: Math.random() * 0.5 + 0.15
    });
}


// рисуем частицы
function drawParticles() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for (const particle of particles) {

        particle.x += particle.speedX;
        particle.y += particle.speedY;


        // если частица улетела за экран
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;

        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;


        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(245, 185, 170, ${particle.opacity})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor =
            "rgba(210, 105, 120, 0.8)";

        ctx.fill();
    }

    requestAnimationFrame(drawParticles);
}

drawParticles();



// ---------- MOUSE POSITION ----------

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

window.addEventListener("mousemove", (event) => {

    mouseX = event.clientX;
    mouseY = event.clientY;

});



// ---------- BACKGROUND PARALLAX ----------

const background =
    document.querySelector(".background");

let currentX = 0;
let currentY = 0;

function moveBackground() {

    const targetX =
        (mouseX / window.innerWidth - 0.5) * 18;

    const targetY =
        (mouseY / window.innerHeight - 0.5) * 18;


    currentX +=
        (targetX - currentX) * 0.03;

    currentY +=
        (targetY - currentY) * 0.03;


    if (background) {

        background.style.transform =
            `scale(1.05) translate(${currentX}px, ${currentY}px)`;

    }


    requestAnimationFrame(moveBackground);
}

moveBackground();



// ---------- CARD TILT ----------

const card =
    document.querySelector(".card");

if (card) {

    card.addEventListener("mousemove", (event) => {

        const rect =
            card.getBoundingClientRect();


        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;


        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;


        const rotateX =
            ((y - centerY) / centerY) * -2;

        const rotateY =
            ((x - centerX) / centerX) * 2;


        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;
    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

}

// ========================================
// MUSIC PLAYER
// ========================================

console.log("PLAYLIST JS WORKS");

const songs = [
    {
        title: "Кишлак — Похоть",
        file: "images/music/song1.mp3",
        cover: "images/covers/cover1.jpg"
    },

    {
        title: "Кишлак — Самый лучший день",
        file: "images/music/song2.mp3",
        cover: "images/covers/cover2.jpg"
    },

    {
        title: "Кишлак — Эскапист",
        file: "images/music/song3.mp3",
        cover: "images/covers/cover2.jpg"
    },

    {
        title: "Кишлак — Грязный кайф",
        file: "images/music/song4.mp3",
        cover: "images/covers/cover4.jpg"
    },

    {
        title: "Сметана Band — Жестокая я",
        file: "images/music/song5.mp3",
        cover: "images/covers/cover5.jpg"
    },
    {
        title: "Сметана Band — Хеви-Метал Рейв",
        file: "images/music/song6.mp3",
        cover: "images/covers/cover6.jpg"
    },
    {
        title: "Сметана Band — Плохие манеры",
        file: "images/music/song7.mp3",
        cover: "images/covers/cover6.jpg"
    },
    {
        title: "Сметана Band — Пить-плакать",
        file: "images/music/song8.mp3",
    cover: "images/covers/cover6.jpg"
    },
    {
        title: "Сметана Band — В моём тихом омуте",
        file: "images/music/song9.mp3",
       cover: "images/covers/cover7.jpg"
    },
    {
        title: "Сметана Band — Порнорежиссёр",
        file: "images/music/song10.mp3",
        cover: "images/covers/cover10.jpg"
    }
];


let currentSong = 0;


const audio =
    document.getElementById("audio");

const playButton =
    document.getElementById("play");

const prevButton =
    document.getElementById("prev");

const nextButton =
    document.getElementById("next");

const songTitle =
    document.getElementById("song-title");

const progress =
    document.getElementById("progress");

const currentTime =
    document.getElementById("current-time");

const duration =
    document.getElementById("duration");

const volume =
    document.getElementById("volume");


const playerIcons = {"play": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m8 5 12 7-12 7z\"/></svg>", "pause": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9 5v14M15 5v14\"/></svg>", "volume": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12\"/></svg>", "mute": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6\"/></svg>"};
const muteButton = document.getElementById("mute");
const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");
let shuffle = false;
let history = [];
let upcoming = [];
function refillShuffle() {
    upcoming = songs.map((_, i) => i).filter(i => i !== currentSong);
    for (let i = upcoming.length - 1; i > 0; i--) {
        const k = Math.floor(Math.random() * (i + 1));
        [upcoming[i], upcoming[k]] = [upcoming[k], upcoming[i]];
    }
}
function loadSong(index) {
    currentSong = index;
    audio.src = songs[index].file;
    songTitle.textContent = songs[index].title;
    progress.value = 0;
    paintRange(progress);
    currentTime.textContent = duration.textContent = "0:00";
    updateTrackInfo();
}
function startSong(index) {
    loadSong(index);
    audio.play().catch(console.error);
}
function syncPlay() {
    playButton.innerHTML = playerIcons[audio.paused ? "play" : "pause"];
    playButton.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
}
playButton.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(console.error); else audio.pause();
});
nextButton.addEventListener("click", () => {
    if (shuffle) {
        if (!upcoming.length) refillShuffle();
        history.push(currentSong);
        startSong(upcoming.pop() ?? currentSong);
    } else startSong((currentSong + 1) % songs.length);
});
prevButton.addEventListener("click", () => {
    if (shuffle && history.length) {
        upcoming.push(currentSong);
        startSong(history.pop());
    } else if (shuffle) { audio.currentTime = 0; }
    else startSong((currentSong + songs.length - 1) % songs.length);
});
shuffleButton.addEventListener("click", () => {
    shuffle = !shuffle;
    shuffleButton.setAttribute("aria-pressed", String(shuffle));
    history = []; refillShuffle();
});
repeatButton.addEventListener("click", () => {
    audio.loop = !audio.loop;
    repeatButton.setAttribute("aria-pressed", String(audio.loop));
});
function paintRange(el) {
    el.style.setProperty("--fill", `${100 * (Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min))}%`);
}
audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(audio.duration) || !audio.duration) return;
    progress.value = audio.currentTime / audio.duration * 100;
    paintRange(progress);
    currentTime.textContent = formatTime(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => { duration.textContent = formatTime(audio.duration); });
progress.addEventListener("input", () => {
    paintRange(progress);
    if (Number.isFinite(audio.duration)) audio.currentTime = Number(progress.value)/100 * audio.duration;
});
function readSetting(key, fallback) { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } }
function saveSetting(key, value) { try { localStorage.setItem(key, String(value)); } catch {} }
let savedVolume = Number(readSetting("august-volume", "0.7"));
audio.volume = Number.isFinite(savedVolume) ? Math.max(0, Math.min(1, savedVolume)) : 0.7;
audio.muted = readSetting("august-muted", "false") === "true";
function syncVolume() {
    volume.value = audio.muted ? 0 : audio.volume;
    paintRange(volume);
    const silent = audio.muted || audio.volume === 0;
    muteButton.innerHTML = playerIcons[silent ? "mute" : "volume"];
    muteButton.setAttribute("aria-label", silent ? "Unmute" : "Mute");
    saveSetting("august-volume", audio.volume);
    saveSetting("august-muted", audio.muted);
}
volume.addEventListener("input", () => { audio.volume = Number(volume.value); audio.muted = false; syncVolume(); });
muteButton.addEventListener("click", () => {
    if (audio.volume === 0) { audio.volume = 0.7; audio.muted = false; }
    else audio.muted = !audio.muted;
    syncVolume();
});
audio.addEventListener("ended", () => nextButton.click());

// формат времени

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const secs =
        Math.floor(seconds % 60);

    return `${minutes}:${secs
        .toString()
        .padStart(2, "0")}`;
}


const songCover = document.getElementById("song-cover");
const trackCounter = document.getElementById("track-counter");
const playlistToggle = document.getElementById("playlist-toggle");
const playlistList = document.getElementById("playlist-list");

playlistToggle.addEventListener("click", () => {
    const open = playlistList.classList.toggle("open");
    playlistToggle.classList.toggle("open", open);
    playlistToggle.setAttribute("aria-expanded", String(open));
});

function renderPlaylist() {
    playlistList.replaceChildren();
    songs.forEach((song, index) => {
        const track = document.createElement("button");
        track.type = "button";
        track.className = "playlist-track";
        track.classList.toggle("active", index === currentSong);
        const number = document.createElement("span");
        number.className = "track-number";
        number.textContent = String(index + 1).padStart(2, "0");
        const name = document.createElement("span");
        name.className = "track-name";
        name.textContent = song.title;
        const icon = document.createElement("span");
        icon.className = "track-icon";
        icon.textContent = index === currentSong ? "♫" : "▶";
        track.append(number, name, icon);
        track.addEventListener("click", () => {
            if (shuffle) { history.push(currentSong); upcoming = upcoming.filter(i => i !== index); }
            currentSong = index;
            loadSong(currentSong);
            audio.play().catch(console.error);
        });
        playlistList.appendChild(track);
    });
}

function updateTrackInfo() {
    songCover.src = songs[currentSong].cover || "images/covers/default.jpg";
    trackCounter.textContent = `${String(currentSong + 1).padStart(2, "0")} / ${songs.length} tracks`;
    renderPlaylist();
}

songCover.addEventListener("error", () => {
    if (!songCover.src.endsWith("/default.jpg")) {
        songCover.src = "images/covers/default.jpg";
    }
});

audio.addEventListener("play", syncPlay);
audio.addEventListener("pause", syncPlay);
audio.addEventListener("error", syncPlay);
syncVolume();
syncPlay();
loadSong(currentSong);
console.log("PLAYLIST LOADED");


// ========================================
// PIXEL CAT
// ========================================

const petCanvas =
    document.getElementById("pixel-cat");

const petCtx =
    petCanvas.getContext("2d");

const catButton =
    document.getElementById("cat-button");

const catMessage =
    document.getElementById("cat-message");


// Цвета котика

const catColors = {
    fur: "#191012",
    lightFur: "#302124",
    eyes: "#b65b70",
    eyeLight: "#f8dce0",
    ears: "#713b49",
    nose: "#ce8993",
    collar: "#a64e65",
    pendant: "#f3e1df"
};


// Состояние котика

let lastPet = Date.now();
let happyUntil = 0;

const catPhrases = [
    "meow ♡",
    "purrr...",
    "hello, stranger",
    "don't forget to rest",
    "you found me ♡",
    "mrrp?",
    "have a lovely day"
];

let catPhrase = "";


// Рисование пикселей

function catRect(x, y, w, h, color) {

    petCtx.fillStyle = color;
    petCtx.fillRect(x, y, w, h);

}


// Рисуем котика

function drawCat() {

    const now = Date.now();

    const sleeping =
        now - lastPet > 30000;

    const blinking =
        now % 4200 < 180;

    const tail =
        sleeping ? 0 :
        Math.floor(Math.sin(now / 450));

    const c = catColors;

    petCtx.clearRect(0, 0, 24, 24);


    // Тень

    catRect(5, 21, 15, 1, "#110d1866");


    // Хвостик

    catRect(17, 16, 3, 5, c.fur);
    catRect(20, 13 + tail, 2, 7, c.fur);


    // Тело

    catRect(9, 12, 9, 9, c.fur);
    catRect(10, 14, 6, 5, c.lightFur);


    // Лапки

    catRect(8, 19, 3, 3, c.fur);
    catRect(15, 19, 4, 3, c.fur);


    // Ушки

    catRect(4, 3, 3, 6, c.fur);
    catRect(7, 5, 2, 4, c.fur);

    catRect(14, 3, 3, 6, c.fur);
    catRect(12, 5, 2, 4, c.fur);

    catRect(5, 5, 1, 3, c.ears);
    catRect(15, 5, 1, 3, c.ears);


    // Голова

    catRect(4, 8, 13, 5, c.fur);
    catRect(5, 7, 11, 7, c.fur);
    catRect(6, 8, 9, 4, c.lightFur);


    // Глазки

    if (sleeping || blinking) {

        catRect(6, 10, 3, 1, c.eyes);
        catRect(12, 10, 3, 1, c.eyes);

    } else {

        catRect(6, 9, 3, 3, c.eyes);
        catRect(12, 9, 3, 3, c.eyes);

        catRect(7, 9, 1, 1, c.eyeLight);
        catRect(13, 9, 1, 1, c.eyeLight);

    }


    // Носик

    catRect(10, 12, 1, 1, c.nose);


    // Ошейник

    catRect(8, 14, 9, 2, c.collar);


    // Подвеска-звёздочка

    catRect(12, 14, 1, 3, c.pendant);
    catRect(11, 15, 3, 1, c.pendant);


    // Сообщения

    if (now < happyUntil) {

        catMessage.textContent = catPhrase;
        catMessage.classList.add("visible");

    } else if (sleeping) {

        catMessage.textContent = "z Z z...";
        catMessage.classList.add("visible");

    } else {

        catMessage.classList.remove("visible");

    }

    requestAnimationFrame(drawCat);
}


// Реакция на нажатие

// ========================================
// CAT INTERACTION
// ========================================

const pixelPet =
    document.getElementById("pixel-pet");


// Звук мурчания

const purrSound =
    new Audio("images/sounds/purr.mp3");

purrSound.volume = 0.4;


// Погладить котика

function petTheCat() {

    lastPet = Date.now();

    happyUntil = Date.now() + 3000;

    catPhrase = catPhrases[
        Math.floor(Math.random() * catPhrases.length)
    ];

    purrSound.currentTime = 0;

    purrSound.play().catch(console.error);
}


// Перетаскивание

let catDragging = false;
let catMoved = false;

let catStartX = 0;
let catStartY = 0;

let catOffsetX = 0;
let catOffsetY = 0;


catButton.addEventListener("pointerdown", (event) => {

    if (event.button !== 0) return;

    const rect = pixelPet.getBoundingClientRect();

    catDragging = true;
    catMoved = false;

    catStartX = event.clientX;
    catStartY = event.clientY;

    catOffsetX = event.clientX - rect.left;
    catOffsetY = event.clientY - rect.top;

    catButton.setPointerCapture(event.pointerId);

});


catButton.addEventListener("pointermove", (event) => {

    if (!catDragging) return;

    const distance = Math.hypot(
        event.clientX - catStartX,
        event.clientY - catStartY
    );

    if (distance > 5) {
        catMoved = true;
    }

    if (!catMoved) return;


    let x = event.clientX - catOffsetX;
    let y = event.clientY - catOffsetY;


    // Не даём котику выйти за экран

    x = Math.max(
        0,
        Math.min(x, window.innerWidth - pixelPet.offsetWidth)
    );

    y = Math.max(
        0,
        Math.min(y, window.innerHeight - pixelPet.offsetHeight)
    );


    pixelPet.style.right = "auto";
    pixelPet.style.bottom = "auto";

    pixelPet.style.left = `${x}px`;
    pixelPet.style.top = `${y}px`;

});


catButton.addEventListener("pointerup", () => {

    catDragging = false;

});


catButton.addEventListener("pointercancel", () => {

    catDragging = false;
    catMoved = true;

});


// Нажатие без перетаскивания

catButton.addEventListener("click", (event) => {

    if (!catMoved || event.detail === 0) {
        petTheCat();
    }

    catMoved = false;

});


// Запускаем котика

drawCat();