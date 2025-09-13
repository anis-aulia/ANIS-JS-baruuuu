const form = document.getElementById("FormSaya");
const hasil = document.getElementById("gatau");
const btnDiv = document.getElementById("btnDiv");

// Fungsi untuk menampilkan cerita
function tampilkanCerita(nama, kelas, pergi) {
  const sekolah = "SMK MEDIA KARYA JAKARTA"; // contoh const
  hasil.style.display = "block";
  hasil.innerHTML = `
    <h2>Cerita Kehidupan Sehari-hari</h2>
    <p>
      Halo semuanya, perkenalkan nama aku <b>${nama}</b>. 
      Saat ini ${nama} bersekolah di <b>${sekolah}</b>. 
      ${nama} duduk di kelas <b>${kelas}</b> dan mengambil jurusan 
      <b>Rekayasa Perangkat Lunak (RPL)</b>.
    </p>
    <p>
      Setiap pagi, ${nama} bangun pukul 04.40 lalu mandi dan sholat Subuh. 
      Setelah itu, ${nama} bersiap-siap untuk berangkat ke <b>${pergi}</b>. 
      Biasanya ${nama} pergi menggunakan sepeda ${ucup}, tiba di ${pergi} sekitar jam 07.00.
    </p>
    <p>
      Di <b>${pergi}</b>, ${nama} mengikuti tadarusan, belajar, dan mengerjakan tugas. 
      Kadang ada jam kosong, biasanya ${nama} dan teman-teman saling bercerita dan bercanda.
    </p>
    <p>
      Setelah kegiatan selesai, siswa akan piket sesuai jadwal lalu pulang. 
      Sampai di rumah, ${nama} membersihkan diri, makan, lalu membantu pekerjaan rumah. 
      Setelah itu, ${nama} biasanya bermain game atau scroll sosial media.
    </p>
  `;
}

// Event submit form
form.addEventListener("submit", function (event) {
  event.preventDefault();
  let nama = document.getElementById("saya").value;
  let kelas = document.getElementById("aral").value;
  let pergi = document.getElementById("aril").value;
  tampilkanCerita(nama, kelas, pergi);
  tampilPesan("Cerita berhasil ditampilkan!");
});

// Event tombol khusus div
btnDiv.addEventListener("click", function () {
  let nama = document.getElementById("saya").value || "Anonim";
  let kelas = document.getElementById("aral").value || "-";
  let pergi = document.getElementById("aril").value || "*";
  tampilkanCerita(nama, kelas, pergi);
});