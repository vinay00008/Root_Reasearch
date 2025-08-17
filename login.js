// var x = document.getElementById("login");
// var y = document.getElementById("register");
// var z = document.getElementById("btn");
// let btn = document.querySelector(".close-btn");

// // Register and login Function.
// function register() {
//     x.style.left = "-400px";
//     y.style.left = "50px";
//     z.style.left = "110px";
// }
// function login() {
//     x.style.left = "50px";
//     y.style.left = "450px";
//     z.style.left = "0px";
// }

// btn.onclick = () =>{
//     window.location.href = "/index.html";
// }








// const x = document.getElementById("login");
// const y = document.getElementById("register");
// const z = document.getElementById("btn");
// const btn = document.querySelector(".close-btn");

// // Toggle functions
// function register() {
//   x.style.left = "-400px";
//   y.style.left = "50px";
//   z.style.left = "110px";
// }
// function login() {
//   x.style.left = "50px";
//   y.style.left = "450px";
//   z.style.left = "0px";
// }
// function closeForm() {
//   window.location.href = "/index.html";
// }
// // For login
// document.getElementById("login").addEventListener("submit", function(event) {
//   event.preventDefault(); // Prevent default form reload

//   const username = event.target.username.value;
//   const password = event.target.password.value;

//   fetch('/login', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ username, password })
//   })
//   .then(res => res.json())
//   .then(data => {
//       if (data.success) {
//           window.location.href = "/dashboard";
//       } else {
//           alert("Login failed!");
//       }
//   })
//   .catch(err => console.error("Error:", err));
// });
// // For registration
// document.getElementById("register").addEventListener("submit", function(event) {
//   event.preventDefault();

//   const username = event.target.username.value;
//   const email = event.target.email.value;
//   const password = event.target.password.value;

//   fetch('/register', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ username, email, password })
//   })
//   .then(res => res.json())
//   .then(data => {
//       if (data.success) {
//           alert("Registration successful!");
//           window.location.href = "/loginPage.html"; // Or wherever your login form is
//       } else {
//           alert("Registration failed!");
//       }
//   })
//   .catch(err => console.error("Error:", err));
// });

const x = document.getElementById("login");
const y = document.getElementById("register");
const z = document.getElementById("btn");
const btn = document.querySelector(".close-btn");

function register() {
  x.style.left = "-400px";
  y.style.left = "50px";
  z.style.left = "110px";
}

function login() {
  x.style.left = "50px";
  y.style.left = "450px";
  z.style.left = "0px";
}

function closeForm() {
  window.location.href = "index.html";
}

// LOGIN
document.getElementById("login").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = event.target.username.value;
  const password = event.target.password.value;

  fetch("http://localhost:3000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem("user", JSON.stringify({ username }));
        alert("✅ Login successful");
        window.location.href = "dashboard.html";
      } else {
        alert(data.message || "Login failed");
      }
    })
    .catch(err => console.error("Error:", err));
});

// REGISTER
document.getElementById("register").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = event.target.username.value;
  const email = event.target.email.value;
  const password = event.target.password.value;

  fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert("✅ Registration successful");
        // window.location.href = "/loginPage.html";
        login();
      } else {
        alert(data.message || "Registration failed");
      }
    })
    .catch(err => console.error("Error:", err));
});

