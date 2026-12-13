// Script sederhana untuk menjalankan Backend (Express) dan Frontend (React Vite) sekaligus.
// Jadi kamu cukup mengetik "npm run dev" di satu terminal saja.

import { spawn } from "node:child_process";

const isWindows = process.platform === "win32";
const npmCmd = isWindows ? "npm.cmd" : "npm";

console.log("=============================================");
console.log("  Menjalankan Rapi Laundry (Mode Development)");
console.log("=============================================");

// Menjalankan server backend di port 3001
const backend = spawn("node", ["backend/server.js"], {
  stdio: "inherit",
});

// Menjalankan UI React (Vite) di port 5173
const frontend = spawn(npmCmd, ["--prefix", "frontend", "run", "dev"], {
  stdio: "inherit",
  shell: isWindows,
});

// Fungsi untuk mematikan kedua proses dengan rapi saat menekan Ctrl + C
function matikanSemua() {
  backend.kill();
  frontend.kill();
  process.exit(0);
}

process.on("SIGINT", matikanSemua);
process.on("SIGTERM", matikanSemua);
