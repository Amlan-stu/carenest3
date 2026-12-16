const login=document.getElementById("log");
const login_box=document.getElementById("login");
let closeBtn = document.getElementById("closeBtn");
let loginForm = document.getElementById("loginForm");
let successMsg = document.getElementById("successMsg");
let freetrial=document.getElementById("start_free");

login.addEventListener("click", function() {
    login_box.classList.add("show");
});

closeBtn.addEventListener("click", function() {
    login_box.classList.remove("show");
});

freetrial.addEventListener("click", function() {
    login_box.classList.add("show");
});

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();
  let patientName = document.getElementById("name").value;

    localStorage.setItem("patientName", patientName);
  successMsg.innerText = "Login Successfully!";

    successMsg.style.color = "green";

    loginForm.reset();

let patientname = localStorage.getItem("patientName");
if (patientname) {
    document.getElementById("name").textContent = patientName;
}

    setTimeout(function() {
        window.location.href = "dashboard.html";
    }, 1000);
});



  