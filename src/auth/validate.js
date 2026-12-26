const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // มีตัวหนังสือ @ ตัวหนังสือ . ตัวหนังสือ
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;
const MIN_PASSWORD = 8;

function checkEmail(email) {
  if (!email.trim()) return "กรอกอีเมลก่อนนะ";
  if (!EMAIL_PATTERN.test(email.trim())) return "อีเมลไม่ถูกต้อง ตัวอย่างเช่น name@example.com";
}

function checkName(name) {
  if (!name.trim()) return "กรอกชื่อก่อนนะ";
}

function checkUsername(username) {
  if (!username.trim()) return "กรอกชื่อผู้ใช้ก่อนนะ";
  if (!USERNAME_PATTERN.test(username.trim())) return "ใช้ตัวอักษรอังกฤษ ตัวเลข หรือ _ ความยาว 3-20 ตัว";
}

function checkNewPassword(password) {
  if (!password) return "กรอกรหัสผ่านก่อนนะ";
  if (password.length < MIN_PASSWORD) return `รหัสผ่านสั้นเกินไป ใช้อย่างน้อย ${MIN_PASSWORD} ตัว`;
}

// เก็บเฉพาะช่องที่มีข้อความเตือนจริง ๆ (ช่องที่ถูกต้องจะได้ undefined)
function keepErrors(checks) {
  return Object.fromEntries(Object.entries(checks).filter(([, message]) => message));
}

export function validateSignUp({ name, username, email, password }) {
  return keepErrors({
    name: checkName(name),
    username: checkUsername(username),
    email: checkEmail(email),
    password: checkNewPassword(password),
  });
}

export function validateProfile({ name, username }) {
  return keepErrors({ name: checkName(name), username: checkUsername(username) });
}

export function validateResetPassword({ currentPassword, newPassword, confirmPassword }) {
  const checks = {
    currentPassword: currentPassword ? undefined : "กรอกรหัสผ่านปัจจุบันก่อนนะ",
    newPassword: checkNewPassword(newPassword),
    confirmPassword: undefined,
  };

  if (!checks.newPassword && newPassword === currentPassword) {
    checks.newPassword = "รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน";
  }
  if (!confirmPassword) checks.confirmPassword = "พิมพ์รหัสผ่านใหม่อีกครั้งนะ";
  else if (confirmPassword !== newPassword) checks.confirmPassword = "รหัสผ่านสองช่องไม่ตรงกัน";

  return keepErrors(checks);
}

export function validateLogin({ email, password }) {
  return keepErrors({
    email: checkEmail(email),
    password: password ? undefined : "กรอกรหัสผ่านก่อนนะ",
  });
}
