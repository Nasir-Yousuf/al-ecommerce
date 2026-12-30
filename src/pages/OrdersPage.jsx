import { Link } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import { formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function OrdersPage() {
  const { orders, cancelOrder } = useStore();

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#116cf2] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to storefront
      </Link>

      <div className="mt-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#116cf2]">
          Order History
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-[#041a43]">
          My orders
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your recent Cash on Delivery orders placed on this device.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-[#cbd9e8] bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf2ff] text-[#116cf2]">
            <Package className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-[#041a43]">
            No orders yet
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Once you place an order through checkout, it will appear right here.
          </p>
          <Link
            to="/"
            className="mt-5 inline-block rounded-full bg-[#116cf2] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0a58cc]"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-3xl border border-[#dbe7f3] bg-white shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#f8fafc] px-6 py-4">
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-400">
                      Order ID
                    </p>
                    <p className="font-extrabold text-[#041a43]">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-400">
                      Placed on
                    </p>
                    <p className="font-semibold text-slate-700">
                      {order.createdAt}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-400">
                      Payment
                    </p>
                    <p className="font-semibold text-slate-700">
                      {order.paymentMethod}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                    order.status === 'Cancelled'
                      ? 'bg-rose-100 text-rose-700'
                      : order.status === 'Delivered'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-[#eaf2ff] text-[#116cf2]'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="p-6">
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded-xl object-cover bg-slate-100"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#102a43]">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          Qty: {item.qty} × {formatPrice(item.price)}
                        </p>
                      </div>
                      <span className="text-sm font-extrabold text-[#041a43]">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <div className="text-xs text-slate-500">
                    Delivering to:{' '}
                    <strong className="text-[#102a43]">
                      {order.customer.name}
                    </strong>{' '}
                    ({order.customer.phone}) — {order.customer.address},{' '}
                    {order.customer.city}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-extrabold text-[#041a43]">
                      Total: {formatPrice(order.total)}
                    </span>
                    {order.status === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => cancelOrder(order.id)}
                        className="rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
                      >
                        Cancel order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
