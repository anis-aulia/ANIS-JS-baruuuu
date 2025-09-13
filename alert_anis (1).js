// Konfirmasi buka halaman
var yakin = confirm("Apakah kamu yakin ingin membuka form di page ini?");
if (yakin) {
  alert("Selamat datang di cerita saya");
} else {
  window.location = "https://www.instagram.com/nsulyaaaaa7_?igsh=MTBvanViMHkyb2x3cQ==";
}

// Prompt input nama
var nama = prompt("Apa yang Mau Kamu Minta?", "Nama");

// Prompt input kelas
var RPL = prompt("Apa yang Mau Kamu Minta?", "Kelas");

// Prompt input pergi
var pergi = prompt("Pergi ke mana?", "Kemana aja boleh");

// Prompt tambahan
var anis = prompt("Sekolah");
var ulul = prompt("Untuk");
var ucup = prompt("Setelah");

// Variabel tambahan
var candra = "motor";
var bubu = "";

// Masukkan hasil prompt ke input form
document.addEventListener("DOMContentLoaded", function () {
  if (nama) document.getElementById("saya").value = nama;
  if (RPL) document.getElementById("aral").value = RPL;
  if (pergi) document.getElementById("aril").value = pergi;
});

// Fungsi alert tambahan
function tampilPesan(teks) {
  alert(teks);
}