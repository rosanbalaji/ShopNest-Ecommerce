import {useEffect,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {api,money} from '../api';
import Loading from '../components/Loading';

export default function MyOrders(){
  const location=useLocation();
  const placedOrderId=location.state?.orderId??null;
  const [orders,setOrders]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[selected,setSelected]=useState(placedOrderId);
  useEffect(()=>{api('orders/mine.php',{auth:true}).then(x=>setOrders(x.orders)).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[]);
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black mb-8">My orders</h1>
      {placedOrderId&&<div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 mb-6 font-semibold">Order #{placedOrderId} placed successfully!</div>}
      {loading?<Loading/>:error?<p className="text-red-600">{error}</p>:!orders.length?<p className="text-slate-500">You haven't placed any orders yet.</p>:(
        <div className="space-y-4">
          {orders.map(o=>(
            <div key={o.id} className="bg-white border rounded-2xl p-5">
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <b>Order #{o.id}</b>
                  <p className="text-sm text-slate-500">{new Date(o.created_at).toLocaleString()}</p>
                </div>
                <span className="rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-sm font-bold">{o.status}</span>
                <b>{money(o.total)}</b>
              </div>
              <button onClick={()=>setSelected(selected===o.id?null:o.id)} className="text-brand font-bold text-sm mt-4">{selected===o.id?'Hide items':'View items'}</button>
              {selected===o.id&&(
                <div className="mt-3 border-t pt-3">
                  {o.items?.map(i=><p key={i.id} className="text-sm py-1">{i.product_name||'Removed product'} × {i.qty} — {money(i.price*i.qty)}</p>)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
