import app from "./app.js";
import { port } from "./src/config/app.config.js";
import { prisma } from "./src/utils/prismaClient.js";

try {
  await prisma.$connect();
  app.listen(port, () => console.log(`Pos Temu Kampus berjalan di http://localhost:${port}`));
} catch (error) {
  console.error("Gagal terhubung ke MySQL. Periksa DATABASE_URL dan layanan MySQL.", error.message);
  await prisma.$disconnect();
  process.exitCode = 1;
}
