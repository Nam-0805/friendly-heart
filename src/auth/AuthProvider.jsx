import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { demoAccount } from "./demoAccount";

// ระบบสมาชิกจำลอง (ยังไม่มี Backend): เก็บบัญชีไว้ใน state เท่านั้น รีเฟรชแล้วหาย
// ตั้งใจไม่เก็บลง localStorage เพราะรหัสผ่านไม่ควรถูกเก็บไว้ในเบราว์เซอร์
// วันหลังมี Backend: เปลี่ยน signUp กับ logIn ให้ส่ง Request ไปหา Server แทน
function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState([demoAccount]);
  const [user, setUser] = useState(null); // null = ยังไม่ได้เข้าสู่ระบบ

  // คืนค่าเป็น errors: { ชื่อช่อง: ข้อความ } ถ้าว่างเปล่า {} แปลว่าสำเร็จ
  function signUp({ name, username, email, password }) {
    const newAccount = {
      name: name.trim(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    const errors = {};
    if (accounts.some((a) => a.username.toLowerCase() === newAccount.username.toLowerCase())) {
      errors.username = "ชื่อผู้ใช้นี้มีคนใช้แล้ว";
    }
    if (accounts.some((a) => a.email === newAccount.email)) {
      errors.email = "อีเมลนี้ถูกใช้งานแล้ว";
    }
    if (Object.keys(errors).length === 0) setAccounts([...accounts, newAccount]);
    return errors;
  }

  function logIn({ email, password }) {
    const account = accounts.find((a) => a.email === email.trim().toLowerCase());
    if (!account) return { email: "ไม่พบบัญชีที่ใช้อีเมลนี้" };
    if (account.password !== password) return { password: "รหัสผ่านไม่ถูกต้อง" };

    // เก็บเฉพาะข้อมูลที่ต้องแสดง ไม่เอารหัสผ่านไปด้วย
    setUser({ name: account.name, username: account.username, email: account.email });
    return {};
  }

  function logOut() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signUp, logIn, logOut }}>{children}</AuthContext.Provider>
  );
}

export default AuthProvider;
