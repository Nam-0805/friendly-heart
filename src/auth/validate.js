const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // มีตัวหนังสือ @ ตัวหนังสือ . ตัวหนังสือ
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;
const MIN_PASSWORD = 8;

function checkEmail(email) {
  if (!email.trim()) return "กรอกอีเมลก่อนนะ";
  if (!EMAIL_PATTERN.test(email.trim())) return "อีเมลไม่ถูกต้อง ตัวอย่างเช่น name@example.com";
}

// เก็บเฉพาะช่องที่มีข้อความเตือนจริง ๆ (ช่องที่ถูกต้องจะได้ undefined)
function keepErrors(checks) {
  return Object.fromEntries(Object.entries(checks).filter(([, message]) => message));
}

export function validateSignUp({ name, username, email, password }) {
  const checks = { name: undefined, username: undefined, email: checkEmail(email), password: undefined };

  if (!name.trim()) checks.name = "กรอกชื่อก่อนนะ";

  if (!username.trim()) checks.username = "กรอกชื่อผู้ใช้ก่อนนะ";
  else if (!USERNAME_PATTERN.test(username.trim())) {
    checks.username = "ใช้ตัวอักษรอังกฤษ ตัวเลข หรือ _ ความยาว 3-20 ตัว";
  }

  if (!password) checks.password = "กรอกรหัสผ่านก่อนนะ";
  else if (password.length < MIN_PASSWORD) {
    checks.password = `รหัสผ่านสั้นเกินไป ใช้อย่างน้อย ${MIN_PASSWORD} ตัว`;
  }

  return keepErrors(checks);
}

export function validateLogin({ email, password }) {
  return keepErrors({
    email: checkEmail(email),
    password: password ? undefined : "กรอกรหัสผ่านก่อนนะ",
  });
}
