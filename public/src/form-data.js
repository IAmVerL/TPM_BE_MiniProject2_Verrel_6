// Express menyajikan UI dan API dari origin yang sama. Live Server memakai port 5500.
const api = location.port === "5500" ? `${location.protocol}//${location.hostname}:3000/api` : "/api";

async function request(path, method = "GET", data) {
  const options = { method };
  if (data !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }
  let response;
  try {
    response = await fetch(`${api}/${path}`, options);
  } catch {
    throw new Error("Gagal terhubung. Periksa koneksi dan pastikan server berjalan.");
  }
  if (response.status === 204) return;
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || `Permintaan gagal (HTTP ${response.status}).`);
  if (!Object.hasOwn(body, "data")) throw new Error("Respons API tidak sesuai. Periksa alamat server.");
  return body.data;
}

export const ambilSemua = () => request("laporan");
export const ambilKategori = () => request("kategori");
export const cariLaporan = (id) => request(`laporan/${id}`);
export const tambahLaporan = (data) => request("laporan", "POST", data);
export const ubahLaporan = (id, data) => request(`laporan/${id}`, "PUT", data);
export const hapusLaporan = (id) => request(`laporan/${id}`, "DELETE");
