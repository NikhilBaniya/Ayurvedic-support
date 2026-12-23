import { useEffect, useState } from "react";
import { CheckCircle, Package, Phone, MapPin, Truck } from "lucide-react";
import { translations } from "../data/translations";
import { Language } from "../types";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

interface StoredOrder {
  orderId: string;
  fullName: string;
  phoneNumber: string;
  fullAddress: string;
  quantity: number;
  totalPrice: number;
  lang: Language;
}

export default function ThankYou() {
  const [order] = useState<StoredOrder | null>(() => {
    try {
      const raw = sessionStorage.getItem("lastOrder");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const lang: Language = order?.lang ?? "ne";
  const t = translations[lang].order;

  useEffect(() => {
    document.title = "Thank You - Ayurvedic Support";
    if (!order) return;

    // Refresh garda Purchase feri count nahos
    if (sessionStorage.getItem("purchaseTracked") === order.orderId) return;

    window.fbq?.("track", "Purchase", {
      value: order.totalPrice,
      currency: "NPR",
      num_items: order.quantity,
      content_type: "product",
    });
    sessionStorage.setItem("purchaseTracked", order.orderId);
  }, [order]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8f5] px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-[#35571b]/20 p-6 sm:p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#cafbd9] text-[#35571b] flex items-center justify-center mx-auto">
          <CheckCircle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#1b2615] font-display">
            {t.successTitle}
          </h1>
          <p className="text-sm text-[#46533f]">{t.successMessage}</p>
        </div>

        {order && (
          <div className="bg-[#faf8f5] rounded-xl p-4 text-left border border-[#35571b]/10 space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between pb-2 border-b border-[#35571b]/10">
              <span className="text-[#64755c] flex items-center gap-1.5">
                <Package className="w-4 h-4 text-[#eb7d26]" />
                {lang === "ne" ? "परिमाण:" : "Quantity:"}
              </span>
              <span className="font-bold text-[#1b2615]">
                {order.quantity} {t.bottleUnit}
              </span>
            </div>

            <div className="flex items-center justify-between pb-2 border-b border-[#35571b]/10">
              <span className="text-[#64755c] flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#4a9a97]" />
                {lang === "ne" ? "ग्राहक तथा फोन:" : "Customer Phone:"}
              </span>
              <span className="font-semibold text-[#1b2615]">
                {order.fullName} ({order.phoneNumber})
              </span>
            </div>

            <div className="flex items-start justify-between pb-2 border-b border-[#35571b]/10 gap-3">
              <span className="text-[#64755c] flex items-center gap-1.5 shrink-0">
                <MapPin className="w-4 h-4 text-[#d74428]" />
                {lang === "ne" ? "डेलिभरी ठेगाना:" : "Delivery Address:"}
              </span>
              <span className="font-semibold text-[#1b2615] text-right">
                {order.fullAddress}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 text-sm font-bold">
              <span className="text-[#1b2615]">
                {lang === "ne"
                  ? "डेलिभरीमा तिर्नुपर्ने रकम (COD):"
                  : "Payable on Delivery:"}
              </span>
              <span className="text-[#d74428] font-mono text-base">
                रु. {order.totalPrice.toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}