import { ambilSemua, ambilKategori, cariLaporan, tambahLaporan, ubahLaporan, hapusLaporan } from "./form-data.js";

const form = document.querySelector("#form-laporan");
const nama = document.querySelector("#nama");
const lantai = document.querySelector("#lantai");
const status = document.querySelector("#status");
const simpan = document.querySelector("#simpan");
const pesan = document.querySelector("#pesan");
const daftar = document.querySelector("#daftar");

const kategori = document.querySelector("#kategori");
const batal = document.querySelector("#batal");
const muat = document.querySelector("#muat");
const judul = document.querySelector("#judul-form");

let idEdit = null;
let sibuk = false;

function kosongkanForm() {
  idEdit = null;
  form.reset();
  judul.textContent = "Laporan baru";
  simpan.textContent = "Tambah laporan";
  batal.hidden = true;
}

async function jalankan(teks, aksi) {
  if (sibuk) return;
  sibuk = true;
  pesan.textContent = teks;
  const kontrol = document.querySelectorAll("input, select, button");
  kontrol.forEach((elemen) => { elemen.disabled = true; });
  try {
    await aksi();
  } catch (error) {
    pesan.textContent = error.message;
  } finally {
    kontrol.forEach((elemen) => { elemen.disabled = false; });
    sibuk = false;
  }
}

function mulaiEdit(id) {
  return jalankan("Memuat detail…", async () => {
    const barang = await cariLaporan(id);
    idEdit = id;
    nama.value = barang.nama;
    lantai.value = barang.lantai;
    status.value = barang.status;
    kategori.value = barang.kategoriId;
    judul.textContent = "Edit laporan";
    simpan.textContent = "Simpan perubahan";
    batal.hidden = false;
    pesan.textContent = "";
    form.scrollIntoView({ block: "nearest" });
  }).then(() => { if (idEdit === id) nama.focus(); });
}

function hapusDariDaftar(id) {
  return jalankan("Menghapus laporan…", async () => {
    await hapusLaporan(id);
    if (idEdit === id) kosongkanForm();
    await setelahPerubahan("Laporan dihapus.");
  });
}

function buatBaris({ id, nama, lantai, status, kategori }) {
  const baris = document.createElement("li");
  const teks = document.createElement("span");
  const namaBarang = document.createElement("strong");
  namaBarang.textContent = nama;
  const lokasi = document.createElement("small");
  lokasi.textContent = `${kategori.nama} · Lantai ${lantai}`;
  teks.append(namaBarang, lokasi);

  const label = document.createElement("span");
  label.className = status === "Hilang" ? "hilang" : "ditemukan";
  label.textContent = status;

  const edit = document.createElement("button");
  edit.textContent = "Edit";
  edit.addEventListener("click", () => mulaiEdit(id));

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.addEventListener("click", () => hapusDariDaftar(id));

  const aksi = document.createElement("div");
  aksi.className = "aksi";
  aksi.append(edit, hapus);
  baris.append(teks, label, aksi);
  return baris;
}

async function tampilkanDaftar() {
  const laporan = await ambilSemua();
  if (laporan.length === 0) {
    const kosong = document.createElement("li");
    kosong.textContent = "Belum ada laporan.";
    daftar.replaceChildren(kosong);
    return;
  }
  daftar.replaceChildren(...laporan.map(buatBaris));
}

async function setelahPerubahan(teks) {
  try {
    await tampilkanDaftar();
    pesan.textContent = teks;
  } catch {
    pesan.textContent = `${teks} Daftar gagal diperbarui. Klik Muat ulang.`;
  }
}

function muatHalaman() {
  return jalankan("Memuat data…", async () => {
    const pilihanLama = kategori.value;
    const pilihan = await ambilKategori();
    kategori.replaceChildren(new Option("Pilih kategori", ""));
    for (const item of pilihan) kategori.add(new Option(item.nama, item.id));
    kategori.value = pilihanLama;
    await tampilkanDaftar();
    pesan.textContent = pilihan.length ? "" : "Belum ada kategori. Jalankan seed atau tambah kategori melalui API.";
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = {
    nama: nama.value.trim(),
    lantai: Number(lantai.value),
    status: status.value,
    kategoriId: Number(kategori.value)
  };
  if (!data.nama) {
    pesan.textContent = "Isi nama barang.";
    nama.focus();
    return;
  }
  jalankan("Menyimpan laporan…", async () => {
    if (idEdit === null) await tambahLaporan(data);
    else await ubahLaporan(idEdit, data);
    kosongkanForm();
    await setelahPerubahan("Laporan disimpan.");
  });
});

batal.addEventListener("click", () => {
  kosongkanForm();
  pesan.textContent = "";
  nama.focus();
});
muat.addEventListener("click", muatHalaman);
muatHalaman();
