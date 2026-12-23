// ====== Google Apps Script — Wedding Backend ======
// Deploy: New deployment > Web app > Execute as: Me > Access: Anyone
//
// Google Sheets cần 3 sheet:
// 1. "RSVP" — Lưu xác nhận tham dự
// 2. "CONFIG" — (tùy chọn) Lưu cấu hình website
// 3. "VISITS" — (tùy chọn) Lưu lượt truy cập

function getSheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function ensureHeaders(sheet, headers) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
}

// ===== doPost — Nhận dữ liệu từ frontend =====
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var data = e.parameter || {};
    if (!data.type && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); } catch (ex) {}
    }

    var now = new Date().toLocaleString('vi-VN');

    // === RSVP ===
    if (data.type === 'rsvp') {
      var sheet = getSheet('RSVP');
      ensureHeaders(sheet, ['ID', 'Họ tên', 'Tham dự tiệc nhà gái', 'Tham dự tiệc nhà trai', 'Số người tham dự', 'Lời chúc', 'Thời gian gửi']);

      var id = 'RSVP-' + (sheet.getLastRow());
      sheet.appendRow([
        id,
        data.guestName || '',
        data.attendNhaGai || 'Không',
        data.attendNhaTrai || 'Không',
        data.guestCount || '1',
        data.message || '',
        now
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: 'ok', id: id }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // === GUESTBOOK / LỜI CHÚC ===
    if (data.type === 'guestbook') {
      var sheet = getSheet('RSVP');
      ensureHeaders(sheet, ['ID', 'Họ tên', 'Tham dự tiệc nhà gái', 'Tham dự tiệc nhà trai', 'Số người tham dự', 'Lời chúc', 'Thời gian gửi']);

      var id = 'WISH-' + (sheet.getLastRow());
      sheet.appendRow([
        id,
        data.authorName || '',
        '',
        '',
        '',
        data.message || '',
        now
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: 'ok', id: id }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // === TRACK VIEW ===
    if (data.type === 'visit') {
      var sheet = getSheet('VISITS');
      ensureHeaders(sheet, ['Thời gian', 'User Agent', 'Referrer']);

      sheet.appendRow([
        now,
        data.userAgent || '',
        data.referrer || ''
      ]);

      return ContentService
        .createTextOutput(JSON.stringify({ status: 'ok' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: 'Unknown type' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// ===== doGet — API endpoints =====
function doGet(e) {
  var action = (e.parameter && e.parameter.action) || '';

  // === getWishes — Lấy lời chúc đã phê duyệt ===
  if (action === 'getWishes' || action === 'getGuestbook') {
    var sheet = getSheet('RSVP');
    if (sheet.getLastRow() < 2) {
      return ContentService
        .createTextOutput(JSON.stringify({ entries: [] }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getValues();
    var entries = [];
    rows.forEach(function (r) {
      if (r[0].toString().indexOf('WISH') === 0 && r[5]) {
        entries.push({
          name: r[1],
          message: r[5],
          time: r[6]
        });
      }
    });
    entries.reverse();

    return ContentService
      .createTextOutput(JSON.stringify({ entries: entries }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // === getWeddingInfo — Lấy thông tin cưới từ CONFIG ===
  if (action === 'getWeddingInfo') {
    var sheet = getSheet('CONFIG');
    if (sheet.getLastRow() < 2) {
      return ContentService
        .createTextOutput(JSON.stringify({ config: {} }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
    var config = {};
    rows.forEach(function (r) {
      if (r[0]) config[r[0]] = r[1];
    });

    return ContentService
      .createTextOutput(JSON.stringify({ config: config }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // === getEvents — Lấy thông tin tiệc cưới ===
  if (action === 'getEvents') {
    return ContentService
      .createTextOutput(JSON.stringify({
        events: [
          {
            id: 'nha-gai',
            title: 'Tiệc Nhà Gái',
            time: '10:30',
            date: '31.01.2027',
            venue: 'Sân vận động',
            address: 'thôn Phong Trung, xã Cát Ngạn, tỉnh Nghệ An'
          },
          {
            id: 'nha-trai',
            title: 'Tiệc Nhà Trai',
            time: '10:30',
            date: '01.02.2027',
            venue: 'Sân vận động thôn Thanh Mỹ',
            address: 'thôn Thanh Mỹ, xã Tam Đồng, tỉnh Nghệ An'
          }
        ]
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
