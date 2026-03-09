import React, { useState } from 'react';
import {
  Ship,
  Calendar,
  MapPin,
  Anchor,
  Plus,
  Trash2,
  Package,
  ClipboardList,
} from 'lucide-react';

export const TradingPanel = ({ state, onSaleSubmit }: any) => {
  const [order, setOrder] = useState({
    customerName: '',
    departureDate: new Date().toISOString().split('T')[0], // The Calendar Date
    vesselName: '',
    depo: '',
    destinationPort: '',
    items: [{ productId: 'p1', quantity: 0, price: 12500 }],
  });

  const total = order.items.reduce((a, b) => a + b.quantity * b.price, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-3xl font-black text-slate-800 flex items-center">
          <Ship className="mr-3 text-blue-600 w-8 h-8" /> LOGISTIK LUAR PULAU
        </h2>
        <p className="text-slate-500">
          Jadwal Pengiriman Kapal & Ekspedisi (Tanjung Perak)
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <h3 className="font-black text-xl flex items-center text-slate-800 border-b pb-4">
            <ClipboardList className="mr-2 text-blue-500" /> Form Order
            Pengiriman
          </h3>

          {/* --- SHIPPING DETAILS --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <div>
              <label className="text-[10px] font-black text-blue-800 uppercase ml-1">
                Nama Pemesan / Tujuan
              </label>
              <input
                placeholder="Misal: Toko Abadi Jaya"
                className="w-full p-3 bg-white border rounded-xl font-bold mt-1"
                value={order.customerName}
                onChange={(e) =>
                  setOrder({ ...order, customerName: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-blue-800 uppercase ml-1 flex items-center">
                <Calendar className="w-3 h-3 mr-1" /> Jadwal Berangkat
                (Calendar)
              </label>
              <input
                type="date"
                className="w-full p-3 bg-white border rounded-xl font-bold mt-1 text-blue-900"
                value={order.departureDate}
                onChange={(e) =>
                  setOrder({ ...order, departureDate: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-blue-800 uppercase ml-1 flex items-center">
                <Anchor className="w-3 h-3 mr-1" /> Nama Kapal / Pelayaran
              </label>
              <input
                placeholder="Misal: KM Dharma Rucitra"
                className="w-full p-3 bg-white border rounded-xl font-bold mt-1"
                value={order.vesselName}
                onChange={(e) =>
                  setOrder({ ...order, vesselName: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-blue-800 uppercase ml-1 flex items-center">
                <MapPin className="w-3 h-3 mr-1" /> Pelabuhan Tujuan
              </label>
              <input
                placeholder="Misal: Banjarmasin"
                className="w-full p-3 bg-white border rounded-xl font-bold mt-1"
                value={order.destinationPort}
                onChange={(e) =>
                  setOrder({ ...order, destinationPort: e.target.value })
                }
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-[10px] font-black text-blue-800 uppercase ml-1">
                Depo Kontainer / Ekspedisi
              </label>
              <input
                placeholder="Nama Depo & Alamat Muat"
                className="w-full p-3 bg-white border rounded-xl font-bold mt-1"
                value={order.depo}
                onChange={(e) => setOrder({ ...order, depo: e.target.value })}
              />
            </div>
          </div>

          {/* --- WHAT THEY ORDER --- */}
          <div className="space-y-3 pt-4">
            <h4 className="font-black text-slate-700 text-sm uppercase mb-2">
              Rincian Muatan (Beras)
            </h4>
            {order.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 bg-slate-50 p-4 rounded-2xl border"
              >
                <select
                  className="flex-1 p-3 bg-white border rounded-xl font-bold"
                  value={item.productId}
                  onChange={(e) => {
                    const n = [...order.items];
                    n[idx].productId = e.target.value;
                    setOrder({ ...order, items: n });
                  }}
                >
                  {state.inventory.map((i: any) => (
                    <option key={i.id} value={i.id}>
                      {i.productName} (Stok: {i.quantity}kg)
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Qty kg"
                  className="w-24 p-3 border rounded-xl font-black text-center"
                  value={item.quantity || ''}
                  onChange={(e) => {
                    const n = [...order.items];
                    n[idx].quantity = Number(e.target.value);
                    setOrder({ ...order, items: n });
                  }}
                />
                <input
                  type="number"
                  placeholder="Harga/kg"
                  className="w-32 p-3 border rounded-xl font-black text-center text-blue-600"
                  value={item.price || ''}
                  onChange={(e) => {
                    const n = [...order.items];
                    n[idx].price = Number(e.target.value);
                    setOrder({ ...order, items: n });
                  }}
                />
                <button
                  onClick={() =>
                    setOrder({
                      ...order,
                      items: order.items.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-slate-300 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={() =>
                setOrder({
                  ...order,
                  items: [
                    ...order.items,
                    { productId: 'p1', quantity: 0, price: 12500 },
                  ],
                })
              }
              className="text-xs font-black text-blue-600 flex items-center hover:bg-blue-50 p-2 rounded-lg transition-colors"
            >
              <Plus className="w-3 h-3 mr-1" /> TAMBAH MUATAN LAIN
            </button>
          </div>

          <div className="pt-6 border-t flex justify-between items-center">
            <div className="text-right flex-1 pr-6">
              <p className="text-[10px] font-black text-slate-400 uppercase">
                Total Nilai Muatan
              </p>
              <p className="text-2xl font-black text-slate-800">
                Rp {total.toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => {
                if (!order.customerName || !order.vesselName)
                  return alert('Mohon lengkapi Nama Pemesan dan Nama Kapal!');
                onSaleSubmit({
                  ...order,
                  totalValue: total,
                  date: order.departureDate,
                  id: `SHP-${Date.now()}`,
                  isCredit: true,
                });
                setOrder({
                  customerName: '',
                  departureDate: new Date().toISOString().split('T')[0],
                  vesselName: '',
                  depo: '',
                  destinationPort: '',
                  items: [{ productId: 'p1', quantity: 0, price: 12500 }],
                });
                alert('Jadwal Pengiriman Kapal Berhasil Disimpan!');
              }}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-blue-700 active:scale-95 transition-all"
            >
              JADWALKAN PENGIRIMAN
            </button>
          </div>
        </div>

        {/* --- LIVE STOK WIDGET --- */}
        <div className="bg-white p-6 rounded-3xl border shadow-sm flex flex-col h-fit sticky top-8">
          <h3 className="font-black text-slate-700 mb-4 px-2 flex items-center">
            <Package className="mr-2 w-4 h-4 text-blue-500" /> Stok Siap Muat
          </h3>
          <div className="space-y-2">
            {state.inventory.map((i: any) => (
              <div
                key={i.id}
                className="p-4 bg-slate-50 rounded-2xl border flex justify-between items-center"
              >
                <span className="font-bold text-slate-600 text-sm">
                  {i.productName}
                </span>
                <span className="font-black text-blue-700">
                  {i.quantity.toLocaleString()} kg
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
