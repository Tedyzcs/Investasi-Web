document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); 
  const loginUser = document.getElementById("loginUser").value.trim();
  const loginPass = document.getElementById("loginPass").value.trim();
  const userData = JSON.parse(localStorage.getItem("userData"));
  if ((loginUser === userData.username || loginUser === userData.email) && loginPass === userData.password) {
  } else {
    alert("❌ Tidak bisa login, karena website ini belum terintegrasi dengan database.");
    window.location.href = "index.html"; 
  }
  
});
