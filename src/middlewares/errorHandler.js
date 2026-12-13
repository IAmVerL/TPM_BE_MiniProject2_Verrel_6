export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof HttpError) {
    return res.status(error.status).json({ message: error.message });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Format JSON tidak valid." });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ message: "Isi permintaan terlalu besar." });
  }
  if (error.code === "P2025") {
    return res.status(404).json({ message: "Data tidak ditemukan." });
  }
  if (error.code === "P2002") {
    return res.status(409).json({ message: "Nama kategori sudah terdaftar." });
  }
  if (error.code === "P2003") {
    if (req.method === "DELETE") {
      return res.status(409).json({ message: "Kategori ini masih digunakan oleh laporan." });
    }
    return res.status(400).json({ message: "Kategori yang dipilih tidak tersedia." });
  }
  console.error(error);
  res.status(500).json({ message: "Terjadi kesalahan pada server." });
}
