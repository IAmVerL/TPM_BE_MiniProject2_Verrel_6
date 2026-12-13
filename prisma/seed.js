import { prisma } from "../src/utils/prismaClient.js";

const contoh = {
  Elektronik: ["Mouse nirkabel", "Kabel USB-C", "Earbud putih", "Power bank", "Kalkulator"],
  "Alat tulis": ["Tempat pensil biru", "Pulpen hitam", "Spidol merah", "Penggaris besi", "Buku catatan"],
  Aksesori: ["Jam tangan", "Gelang kain", "Kacamata baca", "Topi hitam", "Gantungan kunci"],
  "Barang pribadi": ["Payung lipat", "Botol minum", "Jaket denim", "Kotak makan", "Tas kanvas"]
};

try {
  const jumlah = await prisma.$transaction(async (tx) => {
    if (await tx.laporan.count() > 0) return 0;
    const data = [];
    for (const [namaKategori, barang] of Object.entries(contoh)) {
      const kategori = await tx.kategori.upsert({
        where: { nama: namaKategori }, update: {}, create: { nama: namaKategori }
      });
      for (const nama of barang) {
        const nomor = data.length;
        data.push({
          nama, kategoriId: kategori.id, lantai: nomor % 8,
          status: nomor % 2 === 0 ? "Hilang" : "Ditemukan"
        });
      }
    }
    const hasil = await tx.laporan.createMany({ data });
    return hasil.count;
  });
  console.log(jumlah ? `${jumlah} laporan contoh berhasil ditambahkan.` : "Laporan sudah ada. Seed dilewati.");
} catch (error) {
  console.error("Seed gagal.", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
