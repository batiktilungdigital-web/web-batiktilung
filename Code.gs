const SPREADSHEET_ID = '1Jg06qfuC8XmKFyHgv4emkC58fTr6mhHEZzEAoij4ZGc';
const SHEET_GID = 937779420;
const SALES_NAMES = ['Annur', 'Aviena', 'Dea', 'Mayar', 'Karli', 'Selma', 'Yermima', 'Yuni'];

function doPost(event) {
  const data = event && event.parameter ? event.parameter : {};
  const required = ['salesName', 'customerName', 'customerNumber', 'productCount', 'visitCount', 'totalSpend'];
  const hasMissingField = required.some(function (field) {
    return !data[field] || !String(data[field]).trim();
  });

  if (hasMissingField ||
      SALES_NAMES.indexOf(data.salesName) === -1 ||
      !/^\d+$/.test(data.customerNumber) ||
      !/^\d+$/.test(data.productCount) ||
      !/^\d+$/.test(data.visitCount) ||
      !/^\d+$/.test(data.totalSpend)) {
    return responsePage('Data tidak valid', 'Periksa kembali formulir Batik Tilung lalu kirim ulang.');
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheets().filter(function (candidate) {
    return candidate.getSheetId() === SHEET_GID;
  })[0];

  if (!sheet) {
    throw new Error('Sheet tab ' + SHEET_GID + ' tidak ditemukan.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Waktu', 'Nama Sales', 'Nama Pelanggan', 'No. Pelanggan',
        'Jumlah Produk (pcs)', 'Frekuensi Belanja', 'Total Belanja (Rp)'
      ]);
    }
    sheet.appendRow([
      new Date(),
      data.salesName,
      safeCell(data.customerName),
      data.customerNumber,
      Number(data.productCount),
      Number(data.visitCount),
      Number(data.totalSpend)
    ]);
  } finally {
    lock.releaseLock();
  }

  return responsePage('Data berhasil dikirim', 'Data pelanggan berhasil disimpan.');
}

function safeCell(value) {
  const text = String(value).trim();
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function responsePage(title, message) {
  const html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + title + '</title></head><body style="font:16px/1.6 Arial,sans-serif;max-width:560px;margin:12vh auto;padding:24px;color:#17140f">' +
    '<h1>' + title + '</h1><p>' + message + '</p></body></html>';
  return HtmlService.createHtmlOutput(html);
}
