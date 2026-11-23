import { useState } from "react";
import { Link } from "react-router-dom";

const fmt = (v) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

// Illustrative calculator. The rate is entered by the user; no rate is assumed or
// suggested by Finofiii, and the result is not a projection of any fund's returns.
export default function TreasuryCalculator() {
  const [amount, setAmount] = useState(10000000);
  const [days, setDays] = useState(180);
  const [rate, setRate] = useState("");

  const r = parseFloat(rate);
  const valid = amount > 0 && days > 0 && r > 0;
  const result = valid ? (amount * (r / 100) * days) / 365 : null;
  const input = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-gray-900";

  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 max-w-2xl mx-auto mb-10" data-testid="treasury-calculator">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your Earnings</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Amount (₹)</label>
          <input type="number" min="0" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={input} />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Investment Period (Days)</label>
          <input type="number" min="1" max="365" value={days} onChange={(e) => setDays(Number(e.target.value))} className={input} />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-2">Assumed annual rate (% p.a.)</label>
          <input type="number" min="0" step="0.1" placeholder="Enter your own assumption" value={rate} onChange={(e) => setRate(e.target.value)} className={input} />
        </div>
        <div className="bg-emerald-50 rounded-lg p-6 border-2 border-emerald-400">
          <div className="text-sm text-gray-600 mb-2">Illustrative amount at your assumed rate</div>
          <div className="text-4xl font-bold text-emerald-600">{result === null ? "—" : fmt(result)}</div>
          <div className="text-xs text-gray-500 mt-2">
            Simple-interest arithmetic on the figures you enter. Not a forecast of any scheme's returns.
          </div>
        </div>
      </div>
      <Link
        to="/treasury"
        className="mt-6 block w-full text-center px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-bold hover:from-amber-600 hover:to-amber-700 transition-colors"
      >
        Start Treasury Management →
      </Link>
      <p className="text-xs text-gray-500 mt-4">
        Mutual Fund investments are subject to market risks. Read all scheme-related documents carefully. Returns are market-linked and not guaranteed.
      </p>
    </div>
  );
}
