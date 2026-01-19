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

window.addEventListener("load", () => {
  if (typeof firebase !== "undefined") {
    console.log("firebase exists?", typeof firebase !== "undefined");
    console.log("apps:", firebase.apps.length);
  }

  initPledge();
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
