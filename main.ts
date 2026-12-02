import * as fs from "node:fs";
import * as path from "node:path";

const entry = `Nasi Goreng Wok-Hei Sambal Terasi Bakar

Bahan, 2 porsi: 400 g nasi dingin semalam, 150 g ayam dadu, 2 telur, 3 bawang putih cincang, 2 bawang merah, 1 sdm sambal terasi bakar, 2 sdm kecap manis, 1 sdm kecap asin, 1 sdt minyak wijen, 100 g wortel-buncis, 2 daun bawang, 2 sdm minyak, garam-merica.

Panaskan wok api besar 2 menit sampai berasap. Tuang minyak, tumis bawang 30 detik. Masukkan ayam, masak 3 menit sampai cokelat. Pinggirkan, orak-arik telur 40 detik. Masukkan nasi, tekan sodet 2 menit sampai terpisah. Tambah sambal terasi dan kecap; aduk cepat 2 menit api besar sampai ujung nasi gosong ringan. Masukkan sayur, daun bawang; aduk 1 menit. Matikan api, perciki minyak wijen.

Variasi: (1) Udang-nanas: ayam diganti 150 g udang, 80 g nanas, 1 sdt cabai rawit. (2) Jamur: ayam diganti 200 g shiitake, 1 sdm saus tiram.

Tips: nasi dingin semalam agar terpisah; wok panas sebelum minyak agar smoky; jangan aduk terus, jangan tutup wajan, agar tidak lembek.`;

const text = entry.trim();
if (text.length < 1 || text.length > 1000) {
  console.error(`gate: entry must be 1-1000 chars, got ${text.length}`);
  process.exit(1);
}
if (!/\S/.test(text)) {
  console.error("gate: entry must not be whitespace-only");
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`OK: ${text.length} chars`);
