import { prisma } from "../utils/prismaClient.js";

const relasi = { kategori: { select: { id: true, nama: true } } };

export async function daftar(req, res) {
  const data = await prisma.laporan.findMany({ include: relasi, orderBy: { id: "desc" } });
  res.json({ data });
}

export async function detail(req, res) {
  const data = await prisma.laporan.findUniqueOrThrow({ where: { id: req.dataId }, include: relasi });
  res.json({ data });
}

export async function tambah(req, res) {
  const data = await prisma.laporan.create({ data: req.dataInput, include: relasi });
  res.status(201).location(`/api/laporan/${data.id}`).json({ data });
}

export async function ubah(req, res) {
  const data = await prisma.laporan.update({
    where: { id: req.dataId }, data: req.dataInput, include: relasi
  });
  res.json({ data });
}

export async function hapus(req, res) {
  await prisma.laporan.delete({ where: { id: req.dataId } });
  res.status(204).end();
}
