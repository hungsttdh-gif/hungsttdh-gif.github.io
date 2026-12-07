/**
 * HỘP NHẬN ĐIỂM – THẦY ĐỖ HÙNG
 * Dán toàn bộ mã này vào Google Apps Script của bảng tính Google Sheets.
 * ĐỔI MẬT KHẨU GIÁO VIÊN Ở DÒNG DƯỚI trước khi triển khai.
 */
const MAT_KHAU_GV = 'DOI_MAT_KHAU_O_DAY';

const H_KQ = ['t','d','nm','ph','title','mode','sc','mx','full','n','dur','mc','tf','match','short'];
const H_DL = ['ph','nm','exam','mode','answered','total','state','last'];

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.appendRow(head); s.setFrozenRows(1); }
  return s;
}

// Học sinh gửi kết quả / tiến độ làm bài về đây
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.type === 'result') {
      const by = d.by || {};
      sheet_('KetQua', H_KQ).appendRow([d.t, d.d, d.nm, "'" + d.ph, d.title, d.mode, d.sc, d.mx, d.full, d.n, d.dur, by.mc, by.tf, by.match, by.short]);
    } else if (d.type === 'ping') {
      const s = sheet_('DangLam', H_DL);
      const row = ["'" + d.ph, d.nm, d.exam, d.mode, d.answered, d.total, d.state, Date.now()];
      const f = s.createTextFinder(String(d.ph)).matchEntireCell(true).findNext();
      if (f && f.getColumn() === 1) s.getRange(f.getRow(), 1, 1, row.length).setValues([row]);
      else s.appendRow(row);
    }
  } catch (err) {
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Giáo viên xem thống kê (cần đúng mật khẩu)
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.key !== MAT_KHAU_GV) return out_({ error: 'auth' });
  const rd = function (name, H) {
    const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
    if (!s || s.getLastRow() < 2) return [];
    const st = Math.max(2, s.getLastRow() - 2999);
    const v = s.getRange(st, 1, s.getLastRow() - st + 1, H.length).getValues();
    return v.map(function (r) { const o = {}; H.forEach(function (h, i) { o[h] = r[i]; }); return o; });
  };
  const fix = function (x) { x = String(x); return x.length === 9 ? '0' + x : x; };
  const res = rd('KetQua', H_KQ).map(function (o) { o.ph = fix(o.ph); return o; }).reverse();
  const act = rd('DangLam', H_DL).map(function (o) { o.ph = fix(o.ph); return o; });
  return out_({ now: Date.now(), results: res, active: act });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
