const navUser = document.getElementById("navUser");
const userData = JSON.parse(localStorage.getItem("user"));

if (userData && userData.username) {
  navUser.innerHTML = `
    <span style="color: #fff; margin-right: 10px;">Hi, ${userData.username}</span>
    <button class="btn" style="background-color: #18ab15; color: white;" onclick="logout()">Logout</button>
  `;
}

function logout() {
  localStorage.removeItem("user");
  location.reload();
}

let login_btn = document.querySelector(".btn");

login_btn.addEventListener("click", () => {
  window.location.href = "loginPage.html"; // correct
});




