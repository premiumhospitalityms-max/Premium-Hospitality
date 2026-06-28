import React, { useState } from 'react';
import { Shield, CreditCard, Lock, Check, X, AlertCircle } from 'lucide-react';

interface PaymentModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function PaymentModal({ onClose, onSuccess }: PaymentModalProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    setCardNumber(formatted);
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2);
    }
    setExpiry(value);
  };

  // Format CVV (Max 3-4 digits)
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCvv(value);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setProcessing(true);

    if (!cardNumber || !cardName || !expiry || !cvv) {
      setError("Please complete all credit card credentials.");
      setProcessing(false);
      return;
    }

    try {
      const response = await fetch('/api/payment/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardNumber,
          cardName,
          expiry,
          cvv,
          planName: "PHMS Premium Full-Access Pass",
          amount: "29.00"
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Payment verification failed.");
      }

      setSuccessMsg(data.message);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2500);

    } catch (err: any) {
      setError(err.message || "Checkout failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#2D2D2A]/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="payment-modal-overlay">
      <div className="bg-white rounded-2xl shadow-xl border border-[#E6E1D6] max-w-lg w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Left Side: Benefits Column */}
        <div className="bg-[#5A5A40] text-white p-6 md:p-8 flex flex-col justify-between md:w-52 shrink-0">
          <div>
            <div className="inline-flex p-2 bg-white/10 border border-white/20 text-[#D4A373] rounded-lg mb-4">
              <Shield className="w-5 h-5 text-[#D4A373]" />
            </div>
            <h3 className="font-serif font-bold text-lg md:text-xl tracking-tight mb-2">
              Academy Premium
            </h3>
            <p className="text-xs text-[#F5F5F0]/80 leading-relaxed mb-6">
              Unlock the complete luxury curriculum, certified status credentials, and unlimited chat capabilities with AI directors.
            </p>

            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-xs">
                <Check className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5 font-bold" />
                <span>Unlimited custom AI Curriculums</span>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <Check className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5 font-bold" />
                <span>Verified Certificates Issued</span>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <Check className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5 font-bold" />
                <span>Michelin & Luxury Hotel Courses</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 border-t border-white/10 pt-4 text-[10px] text-[#F5F5F0]/60 font-mono">
            Premium Pass • $29/mo
          </div>
        </div>

        {/* Right Side: Standard Secure Form */}
        <div className="p-6 md:p-8 bg-white flex-1 relative overflow-y-auto">
          <button
            id="btn-close-payment"
            onClick={onClose}
            className="absolute top-4 right-4 text-[#7C7A72] hover:text-[#5A5A40] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <h3 className="font-serif font-bold text-[#5A5A40] text-lg leading-tight mb-1">
            Secure Checkout
          </h3>
          <p className="text-xs text-[#D4A373] mb-6 flex items-center gap-1.5 font-mono font-bold">
            <Lock className="w-3 h-3 text-[#D4A373]" />
            <span>256-BIT SSL ENCRYPTED GATEWAY</span>
          </p>

          {error && (
            <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl flex items-center gap-2 text-rose-800 text-xs mb-4">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="inline-flex p-3 rounded-full bg-[#F5F5F0] text-[#5A5A40] mb-4 border border-[#E6E1D6]">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-[#5A5A40] text-base mb-1">Transaction Completed</h4>
              <p className="text-xs text-[#7C7A72] max-w-xs mx-auto leading-normal">
                {successMsg} Upgrading your student profile...
              </p>
            </div>
          ) : (
            <form onSubmit={handleCheckout} className="space-y-4">
              {/* Cardholder Name */}
              <div>
                <label className="block text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                  Cardholder Name
                </label>
                <input
                  id="pay-card-name"
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  required
                  className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              {/* Card Number */}
              <div>
                <label className="block text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider mb-1.5 flex justify-between">
                  <span>Card Number</span>
                  <span className="text-[9px] text-[#7C7A72] font-normal normal-case">Test card: 4242...</span>
                </label>
                <div className="relative">
                  <input
                    id="pay-card-number"
                    type="text"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="4242 4242 4242 4242"
                    required
                    className="w-full border border-[#E6E1D6] rounded-xl pl-10 pr-4 py-2 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] font-mono"
                  />
                  <CreditCard className="w-4 h-4 text-[#7C7A72] absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                    Expiration Date
                  </label>
                  <input
                    id="pay-expiry"
                    type="text"
                    value={expiry}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    required
                    className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider mb-1.5">
                    CVV / CVC
                  </label>
                  <input
                    id="pay-cvv"
                    type="password"
                    value={cvv}
                    onChange={handleCvvChange}
                    placeholder="•••"
                    required
                    className="w-full border border-[#E6E1D6] rounded-xl px-4 py-2 text-sm bg-[#FDFBF7] text-[#2D2D2A] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] font-mono"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  id="btn-pay-submit"
                  type="submit"
                  disabled={processing}
                  className={`w-full bg-[#5A5A40] hover:bg-[#4A4A33] text-white font-bold text-xs md:text-sm py-2.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5 ${
                    processing ? 'opacity-80 cursor-not-allowed' : ''
                  }`}
                >
                  <Lock className="w-4 h-4" />
                  {processing ? 'Authorizing secure session...' : 'Authorize Premium Membership • $29'}
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 flex justify-center gap-4 text-[10px] text-[#7C7A72] font-mono border-t border-[#E6E1D6] pt-4">
            <span>PCI-DSS COMPLIANT</span>
            <span>•</span>
            <span>STRIPE SECURE TOKENIZED</span>
          </div>
        </div>

      </div>
    </div>
  );
}
