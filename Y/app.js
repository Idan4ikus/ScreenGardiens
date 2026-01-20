const initPledge = () => {
  const overlay = document.getElementById("pledgeOverlay");
  const checkbox = document.getElementById("pledgeCheckbox");
  const acceptButton = document.getElementById("pledgeAccept");
  if (!overlay || !checkbox || !acceptButton) return;

  const alreadyAccepted = localStorage.getItem("pledgeAccepted") === "true";
  if (!alreadyAccepted) {
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
  }

  checkbox.addEventListener("change", () => {
    acceptButton.disabled = !checkbox.checked;
  });

  acceptButton.addEventListener("click", () => {
    localStorage.setItem("pledgeAccepted", "true");
    overlay.classList.remove("is-visible");
    overlay.setAttribute("aria-hidden", "true");
  });
};

const formatTime = (value) => {
  if (!Number.isFinite(value) || value <= 0) return "0:00";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const initPodcastPlayers = () => {
  const cards = document.querySelectorAll("[data-podcast]");
  if (!cards.length) return;

  cards.forEach((card) => {
    const audio = card.querySelector(".podcast-audio");
    const playButton = card.querySelector(".podcast-play");
    const range = card.querySelector(".podcast-range");
    const current = card.querySelector(".podcast-current");
    const duration = card.querySelector(".podcast-duration");
    const fileInput = card.querySelector(".podcast-input");
    if (!audio || !playButton || !range || !current || !duration) return;

    const syncDuration = () => {
      range.max = audio.duration || 0;
      duration.textContent = formatTime(audio.duration);
    };

    playButton.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
    });

    audio.addEventListener("play", () => {
      playButton.textContent = "Pause";
    });

    audio.addEventListener("pause", () => {
      playButton.textContent = "Play";
    });

    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("timeupdate", () => {
      if (!range.matches(":active")) {
        range.value = audio.currentTime;
      }
      current.textContent = formatTime(audio.currentTime);
    });

    range.addEventListener("input", () => {
      audio.currentTime = Number(range.value);
    });

    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const objectUrl = URL.createObjectURL(file);
        if (audio.dataset.objectUrl) {
          URL.revokeObjectURL(audio.dataset.objectUrl);
        }
        audio.dataset.objectUrl = objectUrl;
        audio.src = objectUrl;
        audio.load();
      });
    }
  });
};

window.addEventListener("load", () => {
  if (typeof firebase !== "undefined") {
    console.log("firebase exists?", typeof firebase !== "undefined");
    console.log("apps:", firebase.apps.length);
  }

  initPledge();
  initPodcastPlayers();
});

function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();

  firebase.auth()
    .signInWithPopup(provider)
    .then((result) => {
      const user = result.user;
      document.querySelector("h1").textContent = `Hello ${user.displayName}`;
      console.log(user);
    })
    .catch((err) => {
      console.log(err.code, err.message);
    });
}
