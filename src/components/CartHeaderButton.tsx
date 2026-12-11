"use client";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartHeaderButton() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-gray-700 hover:text-amber-600 transition-colors">
      <ShoppingBag size={24} />
      {cartCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
          {cartCount}
        </span>
      )}
    </button>
  );
}
