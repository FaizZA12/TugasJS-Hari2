//Level 1 Variabel & Operator (10 Soal Dasar)

//1. Varibel nama lengkap
// let namaLengkap = "Faiz"; //variabel untuk menyimpan teks
// console.log(namaLengkap); //tampilan buat isi variable ke console

//2. Tambah dua angka
// let angka1 = 15; //variabel angka pertama
// let angka2 = 5; //variabel angka kedua
// console.log(angka1 + angka2); //tampilan hasil perjumlahan

//3. Ubah angka1 jadi 20, lalu kali
// angka1 = 20; //update nilai angka1
// console.log(angka1 * angka2); //dikalikan angka1 dan angka2

//4. Perbagian
// let x = 10; //variable x
// let y = 3; //variable y
// console.log(x % y); //hasil

//5. saldo dikurangi
// let saldo = 10000;
// saldo = saldo - 25000; //kurangi saldo
// console.log(saldo); 

//6. Boolean (true/false)
// let isStudent = true; //tipe data boolean
// console.log(isStudent);

//7. Volume Balok
// let panjang = 5, lebar = 4, tinggi = 3;
// let volume = panjang * lebar * tinggi; //dikalikan volume balok
// console.log(volume);

//8. Operator
// let harga = 10000;
// harga += 10000; //sama dengan harga = harga + harga
// console.log(harga);

//9. Gabung string pakai =+
// let greeting = "Selamat";
// greeting += " pagi"; //string bisa ditambah
// console.log(greeting);

//10. Total Pembelian
// let totalPembelian = 150000;
// totalPembelian += 0.9; //kali dengan 0.9 = diskon 10%
// console.log(totalPembelian);







//Level 2 : Kondisi & Fungsi Dasar (10 Soal)

//1. Cek Umur
// let umurBudi = 25;
// let umurAndi = 30;
// console.log(umurBudi < umurAndi); //true kalau Budi lebih muda dari Andi

//2. Cek Password
// let password = "rahasia123";
// console.log(password === "rahasia123"); //cek apakah sama

//3. Nilai ujian 85 (di antara 80-90)
// let nilaiUjian = 85;
// console.log(nilaiUjian >= 80 && nilaiUjian <= 90); //pake (&&)

//4. OR (||)
// let cuaca = "hujan";
// let adaPayung = true;
// console.log(cuaca === "hujan" || adaPayung); //salah satu true + hasil true

//5. Function Sapa
// function sapa() {
    // console.log("Halo, selamat datang!");
// }
// sapa();

//6. Function Jumlahkan
// function Jumlahkan(a, b) {
    // return a + b; //fungsi dengan parameter & return hasil
// }
// console.log(Jumlahkan(9, 7));

//7. Cek Lulus
// let nilai = 75;
// if (nilai >= 75) {
    // console.log("Anda Lulus!");
// } else {
    // console.log("Anda belum Lulus!");
// }

//8. genap atau ganjil
// let angka = 10;
// if (angka %2 ===0) {
    // console.log("Genap");    
// } else {
    // console.log("Ganjil");
// }

//9, Function Cek Umur
// function cekUmur(umur) {
    // if (umur > 17) {
        // console.log("Sudah Dewasa");
    // } else {
        // console.log("Belum Dewasa");
        // 
    // }
// }
// cekUmur(20);

//10. Fungsi cek nilai
// function ceknilai(nilai) {
    // if (nilai > 90) {
        // console.log("Nilai Kamu A");
    // } else {
        // console.log("Nilai Kamu Belum A");
    // }
// }
// ceknilai(95);


//Level 3 Tantangan (5 Soal)

//1. Prompt nama (Gunakan HTML Index untuk Mengecek)
let nama = prompt("Masukkan nama:");
if (nama) {
    console.log("Selamat Datang, " + nama + "!");
} else {
    console.log("Kamu tidak memasukkan nama");
}

//2. Function hitung diskon
// function hitungdiskon(totalBelanja, persenDiskon) {
    // return totalBelanja - (totalBelanja + persenDiskon / 100);
// }
// console.log(hitungdiskon(200000, 10)); //hasil 100000

//3. Function hitung pajak
// function hitungPajak(gaji, persenPajak) {
    // return gaji - (gaji * persenPajak / 100);
// }
// console.log(hitungPajak(500000, 5)); // hasil 4.750.000

//4. Function cek kelayakan mengemudi
// function cekkelayakan(umur, punyaSIM) {
    // if (umur > 18 && punyaSIM) {
        // console.log("Kamu layak mengemudi");
    // } else {
        // console.log("Kamu belum layak mengemudi");
    // }
// }
// cekkelayakan(20, true);

//5. Function cek suhu
// function cekSuhu(suhu) {
    // if (suhu > 30) {
        // console.log("Suhu Panas");
    // } else if (suhu >= 20 && suhu <= 30) {
        // console.log("Suhu Normal");
    // } else {
        // console.log("Suhu Dingin");
    // }
// }
// cekSuhu(25);