const amountInput = document.getElementById("amountInput");
const errorMsg = document.getElementById("errorMsg");
const submitBtn = document.getElementById("submitBtn");
const checkbox = document.getElementById("agree");
const hasilBungaElems = document.querySelectorAll(".hasil-bunga");

const tenorRates = {
  1: 5,    
  3: 15,   
  6: 50,   
  12: 100  
};

function formatRupiah(angka) {
  return "Rp " + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function hitungBunga() {
  let nominal = parseInt(amountInput.value.replace(/\./g, "")) || 0;

  if (nominal < 1000000) {
    errorMsg.style.display = "block";
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.6";
    hasilBungaElems.forEach(el => el.innerText = "Rp 0");
    return;
  } else {
    errorMsg.style.display = "none";
    submitBtn.disabled = false;
    submitBtn.style.opacity = "1";
  }

  hasilBungaElems.forEach(el => {
    const tenor = parseInt(el.dataset.tenor);
    const rate = tenorRates[tenor];
    const bunga = nominal * (rate / 100);
    el.innerText = formatRupiah(Math.round(bunga));
  });
}

amountInput.addEventListener("input", function () {
  let value = this.value.replace(/\D/g, "");
  this.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  hitungBunga();
});

hitungBunga();

submitBtn.addEventListener("click", function () {
  if (!checkbox.checked) {
    alert("Anda harus menyetujui syarat layanan terlebih dahulu!");
    return;
  }
  if (!submitBtn.disabled) {
    alert("Anda harus melakukan daftar sebelum membuka deposito.");
    window.location.href = "register.html";
  }
});
