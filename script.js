// 1️⃣ Dark Mode Button

const darkToggle = document.getElementById("darkToggle");

darkToggle.addEventListener("click", function () {

  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
  } else {
    document.body.classList.add("dark");
  }

});
// 2️⃣ Apply Button

const applyBtn = document.querySelector(".btn-secondary");

applyBtn.addEventListener("click", function () {
  alert("You applied successfully!");
});
// 3️⃣ Form Validation (Basic)

const form = document.querySelector(".join-form");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  const name = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill all fields");
  } else {
    alert("Form submitted");
  }

});
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Clicked");
  });
});
/* ========= AUTH MODAL LOGIC ========= */

const signupBtn = document.getElementById("signupBtn");
const authModal = document.getElementById("authModal");
const closeAuth = document.getElementById("closeAuth");
const authButtons = document.querySelectorAll(".auth-btn");

function openAuthModal() {
  authModal.classList.add("active");
}

function closeAuthModal() {
  authModal.classList.remove("active");
}

signupBtn.addEventListener("click", openAuthModal);
closeAuth.addEventListener("click", closeAuthModal);

authButtons.forEach(button => {
  button.addEventListener("click", () => {

    let provider = "";

    if (button.classList.contains("google")) {
      provider = "Google";
    } else if (button.classList.contains("Email")) {
      provider = "Email Signup";
    } else {
      
      return;
    }

    alert(`Continue with ${provider} (Address)`);
    closeAuthModal();
  });
});

