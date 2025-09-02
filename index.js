import makeWASocket, { useMultiFileAuthState } from "@whiskeysockets/baileys"

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session")

  const sock = makeWASocket({
    auth: state
  })

  sock.ev.on("creds.update", saveCreds)

  sock.ev.on("connection.update", (update) => {
    const { connection } = update
    if (connection === "open") {
      console.log("✅ Bot berhasil konek ke WhatsApp")
    } else if (connection === "close") {
      console.log("❌ Koneksi terputus, coba ulang...")
      startBot()
    }
  })

  // --- CONTOH BROADCAST ---
  async function kirimBroadcast() {
    let target = [
      "6281234567890@s.whatsapp.net",
      "6289876543210@s.whatsapp.net"
    ]

    for (let nomor of target) {
      await sock.sendMessage(nomor, { text: "Halo, ini pesan broadcast dari bot 🚀" })
      console.log("✅ Terkirim ke:", nomor)
    }
  }

  setTimeout(kirimBroadcast, 5000)
}

startBot()
