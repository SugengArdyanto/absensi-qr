// ======================================
// scanner.js
// Aplikasi Absensi QR Siswa
// ======================================

// Objek scanner
let html5QrCode = null;

// Status kamera
let scannerAktif = false;

// Mencegah QR terbaca berkali-kali
let sedangMemproses = false;

// Tombol
const btnScan = document.getElementById("btnScan");

// Saat tombol ditekan
btnScan.addEventListener("click", () => {

    if (scannerAktif) {
        stopScanner();
    } else {
        startScanner();
    }

});

// =========================
// Menyalakan Kamera
// =========================
async function startScanner() {

    html5QrCode = new Html5Qrcode("reader");

    try {

        const devices = await Html5Qrcode.getCameras();

        if (!devices || devices.length === 0) {

            alert("Kamera tidak ditemukan.");
            return;

        }

        // Pilih kamera belakang jika ada
        let cameraId = devices[0].id;

        for (let cam of devices) {

            if (
                cam.label.toLowerCase().includes("back") ||
                cam.label.toLowerCase().includes("rear")
            ) {
                cameraId = cam.id;
                break;
            }

        }

        await html5QrCode.start(

            cameraId,

            {
                fps: 10,
                qrbox: 250
            },

            onScanSuccess,

            () => {
                // Abaikan error pembacaan QR
            }

        );

        scannerAktif = true;

        btnScan.textContent = "🛑 Stop Kamera";

        document.getElementById("status").innerHTML =
            "📷 Kamera Aktif";

    } catch (err) {

        console.error(err);

        alert("Gagal membuka kamera.");

    }

}

// =========================
// Mematikan Kamera
// =========================
async function stopScanner() {

    if (!scannerAktif) return;

    await html5QrCode.stop();

    await html5QrCode.clear();

    scannerAktif = false;

    btnScan.textContent = "📷 Mulai Kamera";

    document.getElementById("status").innerHTML =
        "Scanner Berhenti";

}

// =========================
// Saat QR berhasil dibaca
// =========================
function onScanSuccess(decodedText) {

    if (sedangMemproses) return;

    sedangMemproses = true;

    document.getElementById("qrValue").textContent =
        decodedText;

    document.getElementById("status").innerHTML =
        "🔍 QR Berhasil Dibaca";

    console.log("QR :", decodedText);

    // =====================
    // Tahap berikutnya:
    // api.js akan dipanggil
    // =====================

    setTimeout(() => {

        sedangMemproses = false;

        document.getElementById("status").innerHTML =
            "Siap Scan";

    }, 2000);

}