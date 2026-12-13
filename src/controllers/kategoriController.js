import { prisma } from "../utils/prismaClient.js";

export async function daftar(req, res) {
  const data = await prisma.kategori.findMany({
    orderBy: { nama: "asc" }, include: { _count: { select: { laporan: true } } }
  });
  res.json({ data });
}

export async function detail(req, res) {
  const data = await prisma.kategori.findUniqueOrThrow({
    where: { id: req.dataId },
    include: { laporan: { orderBy: { id: "desc" } } }
  });
  res.json({ data });
}

export async function tambah(req, res) {
  const data = await prisma.kategori.create({ data: req.dataInput });
  res.status(201).location(`/api/kategori/${data.id}`).json({ data });
}

export async function ubah(req, res) {
  const data = await prisma.kategori.update({ where: { id: req.dataId }, data: req.dataInput });
  res.json({ data });
}

export async function hapus(req, res) {
  await prisma.kategori.delete({ where: { id: req.dataId } });
  res.status(204).end();
}
