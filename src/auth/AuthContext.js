import { createContext, useContext } from "react";

// กล่องกลางเก็บข้อมูลผู้ใช้ หน้าไหนอยากรู้ว่าใครเข้าสู่ระบบอยู่ เรียก useAuth() ได้เลย
export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}
