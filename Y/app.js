window.addEventListener("load", () => {
  console.log("firebase exists?", typeof firebase !== "undefined");
  console.log("apps:", firebase.apps.length);
});

function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();

  firebase.auth().signInWithPopup(provider)
    .then((result) => {
      const user = result.user;
      document.querySelector("h1").textContent = `Hello ${user.displayName}`;
      console.log(user);
    })
    .catch((err) => {
      console.log(err.code, err.message);
    });
}
