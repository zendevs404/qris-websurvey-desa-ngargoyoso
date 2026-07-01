/**
 * Google Apps Script Web App — Backend Kuesioner QRIS UMKM Desa Ngargoyoso
 * ---------------------------------------------------------------------
 * Cara pakai:
 * 1. Buat Google Sheet baru, beri nama misalnya "Kuesioner QRIS Ngargoyoso".
 * 2. Buka menu Extensions > Apps Script, hapus isi Code.gs default, lalu
 *    tempel (paste) seluruh isi file ini.
 * 3. Jalankan fungsi `setupSheet` sekali secara manual (klik Run) untuk
 *    membuat header kolom otomatis. Izinkan (authorize) permintaan akses.
 * 4. Klik Deploy > New deployment > pilih tipe "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Salin URL Web App yang dihasilkan, lalu tempel sebagai nilai
 *    NEXT_PUBLIC_APPS_SCRIPT_URL di file .env.local pada project Next.js.
 * 6. Setiap kali mengubah kode ini, buat "New deployment" lagi (versi baru)
 *    agar perubahan aktif di URL yang sama, atau gunakan "Manage deployments".
 *
 * NOTE: Jika Anda meng-upgrade dari struktur lama (tanpa kolom profil UMKM),
 * jalankan ulang `setupSheet` pada sheet baru, atau sesuaikan header kolom
 * pada sheet lama secara manual agar urutannya sama seperti daftar HEADERS
 * di bawah ini sebelum menambahkan data baru.
 */

const SHEET_NAME = "Responses";
const HEADERS = [
  "Timestamp",
  "Nama Pemilik",
  "Nama Usaha",
  "Jenis Usaha",
  "Lokasi Usaha",
  "Lama Usaha",
  "Q1",
  "Q2",
  "Q3",
  "Q4",
  "Q5",
  "Q6",
  "Q7",
  "Average Score",
  "Benefit Percentage",
  "Suggestion",
];

function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/** Resolves the "Jenis Usaha" value to store: custom text when "Lainnya" is picked. */
function resolveBusinessType_(d) {
  if (d.businessType === "Lainnya" && d.businessTypeOther) {
    return String(d.businessTypeOther).trim();
  }
  return d.businessType || "";
}

/** Handles GET requests: ?action=list returns all survey rows as JSON. */
function doGet(e) {
  try {
    const action = (e.parameter && e.parameter.action) || "list";
    if (action === "list") {
      const sheet = getSheet_();
      const values = sheet.getDataRange().getValues();
      const rows = [];
      for (let i = 1; i < values.length; i++) {
        const r = values[i];
        if (!r[0]) continue;
        rows.push({
          timestamp: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
          ownerName: r[1] ? String(r[1]) : "",
          businessName: r[2] ? String(r[2]) : "",
          businessType: r[3] ? String(r[3]) : "",
          location: r[4] ? String(r[4]) : "",
          businessDuration: r[5] ? String(r[5]) : "",
          q1: Number(r[6]),
          q2: Number(r[7]),
          q3: Number(r[8]),
          q4: Number(r[9]),
          q5: Number(r[10]),
          q6: Number(r[11]),
          q7: Number(r[12]),
          averageScore: Number(r[13]),
          benefitPercentage: Number(r[14]),
          suggestion: r[15] ? String(r[15]) : "",
        });
      }
      return jsonResponse_({ status: "success", data: rows });
    }
    return jsonResponse_({ status: "error", message: "Unknown action" });
  } catch (err) {
    return jsonResponse_({ status: "error", message: err.toString() });
  }
}

/** Handles POST requests: appends a new questionnaire response row. */
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.action !== "submit") {
      return jsonResponse_({ status: "error", message: "Unknown action" });
    }
    const d = body.data;

    // Basic server-side validation for the required respondent profile fields.
    if (!d.ownerName || String(d.ownerName).trim().length < 3) {
      return jsonResponse_({
        status: "error",
        message: "Nama pemilik usaha wajib diisi (minimal 3 karakter).",
      });
    }
    if (!d.businessName || !String(d.businessName).trim()) {
      return jsonResponse_({ status: "error", message: "Nama usaha wajib diisi." });
    }
    if (!d.businessType) {
      return jsonResponse_({ status: "error", message: "Jenis usaha wajib dipilih." });
    }
    if (d.businessType === "Lainnya" && !String(d.businessTypeOther || "").trim()) {
      return jsonResponse_({ status: "error", message: "Sebutkan jenis usaha Anda." });
    }
    if (!d.location || !String(d.location).trim()) {
      return jsonResponse_({ status: "error", message: "Lokasi usaha wajib diisi." });
    }
    if (!d.businessDuration) {
      return jsonResponse_({ status: "error", message: "Lama usaha wajib dipilih." });
    }

    // Basic server-side validation for the 7 required Likert questions.
    const requiredFields = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"];
    for (const field of requiredFields) {
      const val = Number(d[field]);
      if (!val || val < 1 || val > 5) {
        return jsonResponse_({
          status: "error",
          message: "Data pertanyaan wajib tidak valid.",
        });
      }
    }

    const sheet = getSheet_();
    sheet.appendRow([
      d.timestamp || new Date().toISOString(),
      String(d.ownerName).trim(),
      String(d.businessName).trim(),
      resolveBusinessType_(d),
      String(d.location).trim(),
      d.businessDuration,
      d.q1,
      d.q2,
      d.q3,
      d.q4,
      d.q5,
      d.q6,
      d.q7,
      d.averageScore,
      d.benefitPercentage,
      d.suggestion || "",
    ]);

    return jsonResponse_({ status: "success" });
  } catch (err) {
    return jsonResponse_({ status: "error", message: err.toString() });
  }
}
