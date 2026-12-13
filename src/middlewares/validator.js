import { HttpError } from "./errorHandler.js";

function validId(value) {
  return Number.isInteger(value) && value > 0 && value <= 2147483647;
}

export function periksaId(req, res, next, rawId) {
  const id = Number(rawId);
  if (!/^[1-9]\d*$/.test(rawId) || !validId(id)) {
    throw new HttpError(400, "ID harus berupa bilangan bulat positif.");
  }
  req.dataId = id;
  next();
}

function periksaKolom(body, fields) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "Kirim objek JSON dengan Content-Type application/json.");
  }
  if (Object.keys(body).some((key) => !fields.includes(key))) {
    throw new HttpError(400, "Ada kolom yang tidak dikenali.");
  }
}

function bacaNama(nama, max) {
  if (typeof nama !== "string" || !nama.trim() || nama.trim().length > max) {
    throw new HttpError(400, `Nama wajib diisi dengan maksimal ${max} karakter.`);
  }
  return nama.trim();
}

export function periksaKategori(req, res, next) {
  periksaKolom(req.body, ["nama"]);
  req.dataInput = { nama: bacaNama(req.body.nama, 60) };
  next();
}

export function periksaLaporan(req, res, next) {
  periksaKolom(req.body, ["nama", "lantai", "status", "kategoriId"]);
  const { nama, lantai, status, kategoriId } = req.body;
  const namaBarang = bacaNama(nama, 80);
  if (!Number.isInteger(lantai) || lantai < 0 || lantai > 30) {
    throw new HttpError(400, "Lantai harus berupa angka bulat dari 0 sampai 30.");
  }
  if (!["Hilang", "Ditemukan"].includes(status)) {
    throw new HttpError(400, "Status harus Hilang atau Ditemukan.");
  }
  if (!validId(kategoriId)) {
    throw new HttpError(400, "Pilih ID kategori yang valid.");
  }
  req.dataInput = { nama: namaBarang, lantai, status, kategoriId };
  next();
}
