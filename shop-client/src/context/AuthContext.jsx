import { createContext, useContext, useState } from 'react';
import { api } from '../api';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
  const [user,setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('shop_user')) } catch { return null } });
  async function login(email,password) {
    const result = await api('auth/login.php',{method:'POST',body:{email,password}});
    localStorage.setItem('shop_token',result.token); localStorage.setItem('shop_user',JSON.stringify(result.user)); setUser(result.user); return result.user;
  }
  async function register(name,email,password) { return api('auth/register.php',{method:'POST',body:{name,email,password}}); }
  function logout() { localStorage.removeItem('shop_token'); localStorage.removeItem('shop_user'); setUser(null); }
  return <AuthContext.Provider value={{user,login,register,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
