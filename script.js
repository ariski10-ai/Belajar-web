// Mengambil elemen tombol dan judul dari HTML
const tombol = document.querySelector('.tombol');
const judul = document.querySelector('h1');

// Menambahkan aksi saat tombol diklik
tombol.addEventListener('click', function() {
    judul.textContent = 'Tombol Berhasil Diklik!';
    judul.style.color = '#27ae60';
    alert('Halo! Ini adalah pesan dari JavaScript.');
});