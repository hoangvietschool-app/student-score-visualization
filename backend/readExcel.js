const XLSX = require("xlsx");
const path = require("path");

module.exports = () => {
  const filePath = path.join(__dirname, "data", "diem.xlsx");
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const json = XLSX.utils.sheet_to_json(sheet);

  return json.map(row => ({
    stt: row["STT"],
    ma_hs: row["MaHS"],
    sbd: row["SBD"],
    hoten: row["HoTen"],
    ngaysinh: row["NgaySinh"],
    lop: row["Lop"],
    diem: row["Diem"]
  }));
};
