const header=document.querySelector("header");
window.addEventListener("scroll",function(){
    header.classList.toggle("sticky",window.scrollY>0);
});

let menu=document.querySelector('#menu-icon');
let navlist=document.querySelector('.navlist');

menu.onclick=()=>{
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('open');
};

window.onscroll=()=>{
    menu.classList.remove('bx-x');
    navlist.classList.remove('open');
}
// Audio play button functionality
var playBtn = document.getElementById("playBtn");
var myAudio = document.getElementById("myAudio");
playBtn.addEventListener("click", function() {
    if (myAudio.paused) {
        myAudio.play();
        playBtn.textContent = "❚❚ Pause my work";
    } else {
        myAudio.pause();
        playBtn.textContent = "▶ Watch my work";
    }           
});
        (function(){
    emailjs.init("YOUR_PUBLIC_KEY"); // 🔴 paste here
  })();

  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",   // 🔴 paste here
      "YOUR_TEMPLATE_ID",  // 🔴 paste here
      this
    ).then(() => {
      alert("✅ Message sent successfully!");
      form.reset();
    }, (error) => {
      alert("❌ Failed to send message");
      console.log(error);
    });
  });
// Login functionality
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username === 'admin' && password === 'password123') {
        alert('Login successful!');
    } else {
        alert('Invalid username or password.');
    }
}
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simple check (demo purpose)
    if (username === "admin" && password === "1234") {

        // Save login info
        localStorage.setItem("loggedInUser", username);

        // Redirect after login
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password");
    }
}
// Check login status on page load
window.onload = function() {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
        // Redirect to dashboard if already logged in
        window.location.href = "dashboard.html";
    }
};  
// Logout functionality
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
    