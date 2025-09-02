document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!fullname || !username || !email || !password || !confirmPassword) {
    alert("Semua field wajib diisi!");
    return;
  }

  if (password !== confirmPassword) {
    alert("Password tidak sama!");
    return;
  }

  const userData = { fullname, username, email, password };
  localStorage.setItem("userData", JSON.stringify(userData));

  alert("Registrasi berhasil! Silakan login.");
  window.location.href = "login.html"; 
});
