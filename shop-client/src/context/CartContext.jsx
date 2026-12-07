import { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({children}) {
  const [items,setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('shop_cart')) || [] } catch { return [] } });
  useEffect(()=>localStorage.setItem('shop_cart',JSON.stringify(items)),[items]);
  function add(product,qty=1) {
    const stock = Number(product.stock) || 0;
    if (stock <= 0) return;
    setItems(old => { const found=old.find(x=>x.id===product.id); if(found) return old.map(x=>x.id===product.id?{...x,qty:Math.min(stock,x.qty+qty)}:x); return [...old,{...product,qty:Math.min(stock,qty)}]; });
  }
  function update(id,qty) { setItems(old=>old.map(x=>x.id===id?{...x,qty:Math.max(1,Math.min(Number(x.stock),Number(qty)||1))}:x)); }
  function remove(id) { setItems(old=>old.filter(x=>x.id!==id)); }
  function clear() { setItems([]); }
  const total=items.reduce((s,x)=>s+Number(x.price)*x.qty,0);
  return <CartContext.Provider value={{items,add,update,remove,clear,total,count:items.reduce((s,x)=>s+x.qty,0)}}>{children}</CartContext.Provider>;
}
export const useCart=()=>useContext(CartContext);
