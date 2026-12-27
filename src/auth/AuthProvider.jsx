import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { demoAdmin, demoMember } from "./demoAccounts";

// ระบบสมาชิกจำลอง (ยังไม่มี Backend): เก็บบัญชีไว้ใน state เท่านั้น รีเฟรชแล้วหาย
// ตั้งใจไม่เก็บลง localStorage เพราะรหัสผ่านไม่ควรถูกเก็บไว้ในเบราว์เซอร์
// วันหลังมี Backend: เปลี่ยน signUp กับ logIn ให้ส่ง Request ไปหา Server แทน
function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState([demoAdmin, demoMember]);
  const [userEmail, setUserEmail] = useState(null); // อีเมลของคนที่เข้าสู่ระบบอยู่ null = ยังไม่ได้เข้าสู่ระบบ

  // หาข้อมูลผู้ใช้จากรายการบัญชี แก้โปรไฟล์แล้วทุกหน้าจึงเห็นข้อมูลใหม่ทันที
  const account = accounts.find((a) => a.email === userEmail);
  // ส่งให้หน้าอื่นเฉพาะข้อมูลที่ต้องแสดง ไม่เอารหัสผ่านไปด้วย
  const user = account
    ? {
        name: account.name,
        username: account.username,
        email: account.email,
        avatar: account.avatar,
        bio: account.bio,
        role: account.role,
      }
    : null;

  // แก้ข้อมูลบัญชีของคนที่เข้าสู่ระบบอยู่ บัญชีอื่นคงเดิม
  function updateAccount(changes) {
    setAccounts(accounts.map((a) => (a.email === userEmail ? { ...a, ...changes } : a)));
  }

  function isUsernameTaken(username, otherAccounts) {
    return otherAccounts.some((a) => a.username.toLowerCase() === username.toLowerCase());
  }

  // คืนค่าเป็น errors: { ชื่อช่อง: ข้อความ } ถ้าว่างเปล่า {} แปลว่าสำเร็จ
  function signUp({ name, username, email, password }) {
    const newAccount = {
      name: name.trim(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      avatar: null,
      bio: "",
      role: "member", // สมัครเองได้เป็นสมาชิกเท่านั้น
    };

    const errors = {};
    if (isUsernameTaken(newAccount.username, accounts)) {
      errors.username = "ชื่อผู้ใช้นี้มีคนใช้แล้ว";
    }
    if (accounts.some((a) => a.email === newAccount.email)) {
      errors.email = "อีเมลนี้ถูกใช้งานแล้ว";
    }
    if (Object.keys(errors).length === 0) setAccounts([...accounts, newAccount]);
    return errors;
  }

  function logIn({ email, password }) {
    const found = accounts.find((a) => a.email === email.trim().toLowerCase());
    if (!found) return { email: "ไม่พบบัญชีที่ใช้อีเมลนี้" };
    if (found.password !== password) return { password: "รหัสผ่านไม่ถูกต้อง" };

    setUserEmail(found.email);
    return {};
  }

  function logOut() {
    setUserEmail(null);
  }

  // คืนค่าเป็น errors เหมือน signUp
  function updateProfile({ name, username, avatar, bio }) {
    const otherAccounts = accounts.filter((a) => a.email !== userEmail); // ชื่อผู้ใช้เดิมของตัวเองใช้ต่อได้
    if (isUsernameTaken(username.trim(), otherAccounts)) return { username: "ชื่อผู้ใช้นี้มีคนใช้แล้ว" };
    updateAccount({ name: name.trim(), username: username.trim(), avatar, bio: bio.trim() });
    return {};
  }

  function isCurrentPassword(password) {
    return account.password === password;
  }

  function changePassword(newPassword) {
    updateAccount({ password: newPassword });
  }

  return (
    <AuthContext.Provider
      value={{ user, signUp, logIn, logOut, updateProfile, isCurrentPassword, changePassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
