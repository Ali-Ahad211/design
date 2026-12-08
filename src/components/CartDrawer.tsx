import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutSuccess: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutSuccess,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 500;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        onCheckoutSuccess();
        onClose();
      }, 2500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-300">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0E0E10] border-l border-white/10 text-white flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5" />
              <div>
                <h3 className="font-display font-bold text-lg uppercase tracking-tight">
                  SHOPPING BAG
                </h3>
                <span className="text-[10px] font-mono text-white/50">
                  {items.length} {items.length === 1 ? 'ITEM' : 'ITEMS'} RESERVED
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="px-6 py-3 bg-[#141416] border-b border-white/5 space-y-1.5">
            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-white/60">
                {amountToFreeShipping > 0
                  ? `ADD $${amountToFreeShipping} FOR COMPLIMENTARY COLD-EXPEDITION DELIVERY`
                  : 'COMPLIMENTARY EXPRESS GLOBAL SHIPPING APPLIED'}
              </span>
              <span className="text-white font-bold">{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <ShoppingBag className="w-12 h-12 stroke-[1] text-white/20" />
                <div className="space-y-1">
                  <p className="font-display text-lg font-bold uppercase">YOUR BAG IS EMPTY</p>
                  <p className="text-xs text-white/50 font-mono">
                    You have not added any winter armor pieces yet.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-white text-black font-mono text-xs uppercase font-bold tracking-wider hover:bg-neutral-200 transition-colors"
                >
                  EXPLORE DROP 01
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-6 border-b border-white/5 items-start group"
                >
                  {/* Item Image */}
                  <div className="w-20 h-26 bg-[#161619] border border-white/10 overflow-hidden shrink-0">
                    <img
                      src={item.product.images.primary}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>

                  {/* Item Specs & Stepper */}
                  <div className="flex-1 flex flex-col justify-between h-26">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display font-bold text-xs uppercase text-white truncate max-w-[190px]">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="text-white/40 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-[10px] font-mono text-white/50 pt-1">
                        <span>SIZE: {item.selectedSize}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <span
                            className="w-2 h-2 rounded-full inline-block border border-white/20"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          {item.selectedColor.name}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-white/20 bg-black/40">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                          className="p-1 px-2 text-white/70 hover:text-white disabled:opacity-30 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono tabular-nums font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 px-2 text-white/70 hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total Item Price */}
                      <span className="font-mono text-xs font-bold tabular-nums text-white">
                        ${item.product.price * item.quantity} USD
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Bottom Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-[#0A0A0B] space-y-4">
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-white/60">
                  <span>SUBTOTAL</span>
                  <span className="text-white font-bold tabular-nums">${subtotal} USD</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>EXPEDITION SHIPPING</span>
                  <span>{subtotal >= freeShippingThreshold ? 'FREE' : '$25 USD'}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>ESTIMATED IMPORT TAXES</span>
                  <span>INCLUDED</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex justify-between font-display font-bold text-base">
                <span>TOTAL</span>
                <span className="tabular-nums">
                  ${subtotal + (subtotal >= freeShippingThreshold ? 0 : 25)} USD
                </span>
              </div>

              {checkoutComplete ? (
                <div className="w-full py-4 bg-emerald-950 border border-emerald-500 text-emerald-200 font-mono text-xs uppercase flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>ARMOR DISPATCH CONFIRMED // ORDER #UNB-8492</span>
                </div>
              ) : (
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-white hover:bg-neutral-200 text-black font-display font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl active:scale-98 disabled:opacity-60"
                >
                  {isCheckingOut ? (
                    <span>PROCESSING ORDER CRYPTO/CARD...</span>
                  ) : (
                    <>
                      <span>PROCEED TO SECURE CHECKOUT</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}

              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-white/40">
                <ShieldCheck className="w-3.5 h-3.5 text-white/60" />
                <span>256-BIT ENCRYPTED LUXURY TRANSACTIONS</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
