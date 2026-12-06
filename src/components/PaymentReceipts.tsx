import { useState } from 'react';
import { ScreenId, Transaction } from '../types';
import { DOCTOR_ELENA_IMAGE, PATIENT_PROFILE } from '../data/mediconnectData';
import { ResilientImage } from './ResilientImage';

interface PaymentReceiptsProps {
  transactions: Transaction[];
  onCompletePayment: (methodLabel: string) => Transaction;
  onNavigate: (screen: ScreenId) => void;
}

type PayMethod = 'upi' | 'card' | 'netbanking';

export function PaymentReceipts({
  transactions,
  onCompletePayment,
  onNavigate,
}: PaymentReceiptsProps) {
  const [method, setMethod] = useState<PayMethod>('upi');
  const [upiId, setUpiId] = useState(PATIENT_PROFILE.upiId);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 8810');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('123');
  const [bank, setBank] = useState('Chase Online Banking');
  const [confirmedTxn, setConfirmedTxn] = useState<Transaction | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<Transaction | null>(null);

  const handlePayNow = () => {
    const methodLabel =
      method === 'upi'
        ? `UPI (${upiId || PATIENT_PROFILE.upiId})`
        : method === 'card'
          ? `Card •••• ${cardNumber.slice(-4) || '8810'}`
          : bank;
    const txn = onCompletePayment(methodLabel);
    setConfirmedTxn(txn);
  };

  const handleDownloadTxt = (txn: Transaction) => {
    const content = [
      'MEDICONNECT PAYMENT RECEIPT',
      '===========================',
      `Receipt ID: ${txn.id}`,
      `Patient: ${PATIENT_PROFILE.name} (${PATIENT_PROFILE.id})`,
      `Provider: ${txn.doctorName} (${txn.specialty})`,
      `Date: ${txn.date}`,
      `Method: ${txn.method}`,
      `Amount Paid: $${txn.amount.toFixed(2)} USD`,
      `Status: ${txn.status}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${txn.id}-receipt.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="py-12">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col gap-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Consultation Payment &amp; Billing
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Complete your payment securely via UPI, Credit/Debit Card, or Net Banking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="font-label text-label-lg text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Back to Patient Dashboard
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Payment Method Selector & Form */}
          <section className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 shadow-[0_10px_30px_-10px_rgba(0,66,157,0.08)] flex flex-col gap-6">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Choose Payment Method
            </h2>

            {/* Method Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setMethod('upi')}
                className={`py-3 px-4 rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
                  method === 'upi'
                    ? 'border-2 border-light-primary bg-light-surface-variant text-light-primary'
                    : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                UPI
              </button>
              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`py-3 px-4 rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
                  method === 'card'
                    ? 'border-2 border-light-primary bg-light-surface-variant text-light-primary'
                    : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                Credit / Debit Card
              </button>
              <button
                type="button"
                onClick={() => setMethod('netbanking')}
                className={`py-3 px-4 rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
                  method === 'netbanking'
                    ? 'border-2 border-light-primary bg-light-surface-variant text-light-primary'
                    : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                Net Banking
              </button>
            </div>

            {method === 'upi' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="upi-id" className="font-label text-label-md text-light-on-surface">
                    UPI ID / VPA
                  </label>
                  <input
                    id="upi-id"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
                  />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Supports Google Pay, PhonePe, Paytm, and BHIM UPI.
                </p>
              </div>
            )}

            {method === 'card' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="card-num" className="font-label text-label-md text-light-on-surface">
                    Card Number
                  </label>
                  <input
                    id="card-num"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-mono-sm text-light-on-surface"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="card-exp"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      Expiry
                    </label>
                    <input
                      id="card-exp"
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-mono-sm text-light-on-surface"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="card-cvv"
                      className="font-label text-label-md text-light-on-surface"
                    >
                      CVV
                    </label>
                    <input
                      id="card-cvv"
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-mono text-mono-sm text-light-on-surface"
                    />
                  </div>
                </div>
              </div>
            )}

            {method === 'netbanking' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="bank-select"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Select Bank
                  </label>
                  <select
                    id="bank-select"
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="rounded-md border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface"
                  >
                    <option>Chase Online Banking</option>
                    <option>Bank of America</option>
                    <option>Citibank</option>
                    <option>Wells Fargo</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handlePayNow}
              className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors shadow-sm"
            >
              Pay $165.00 Now
            </button>

            {confirmedTxn && (
              <div className="rounded-lg bg-light-secondary-container text-light-on-secondary-container p-6 flex flex-col gap-1">
                <div className="flex items-center gap-2 font-title text-title-md">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Payment Confirmed!</span>
                </div>
                <p className="font-body text-body-sm">
                  Transaction ID: <span className="font-mono text-mono-sm">{confirmedTxn.id}</span> ·
                  Amount Paid: ${confirmedTxn.amount.toFixed(2)} via {confirmedTxn.method}
                </p>
              </div>
            )}
          </section>

          {/* Consultation Fee Breakdown */}
          <aside className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 shadow-[0_10px_30px_-10px_rgba(0,66,157,0.08)] flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface border-b border-light-outline-variant/40 pb-4">
              Consultation Fee Breakdown
            </h2>
            <div className="flex items-center gap-4 pb-4 border-b border-light-outline-variant/40">
              <ResilientImage
                src={DOCTOR_ELENA_IMAGE}
                alt="Dr. Elena Rostova"
                fallbackLabel="ER"
                className="w-12 h-12 rounded-full object-cover object-top shrink-0"
              />
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  Dr. Elena Rostova, MD
                </p>
                <p className="font-body text-body-sm text-light-secondary">
                  Cardiology · Mon, Dec 7, 3:30 PM
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 font-body text-body-md">
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Consultation Fee</span>
                <span className="tabular-nums">$180.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-light-on-surface-variant">Platform &amp; Digital Intake</span>
                <span className="tabular-nums">$5.00</span>
              </div>
              <div className="flex justify-between text-light-secondary">
                <span>Insurance Wellness Credit</span>
                <span className="tabular-nums">-$20.00</span>
              </div>
            </div>
            <div className="pt-4 border-t border-light-outline-variant/40 flex justify-between items-center">
              <span className="font-title text-title-lg text-light-on-surface">Total Payable</span>
              <span className="font-display text-headline-md text-light-primary tabular-nums">
                $165.00
              </span>
            </div>
          </aside>
        </div>

        {/* Transaction History */}
        <section className="rounded-lg bg-light-surface-container-lowest p-8 border border-light-outline-variant/60 flex flex-col gap-6">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Transaction History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-body text-body-md">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant/50 font-label text-label-md text-light-on-surface-variant">
                <tr>
                  <th className="p-4">Transaction ID</th>
                  <th className="p-4">Doctor / Service</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Method</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {transactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-light-surface-container-low/50">
                    <td className="p-4 font-mono text-mono-sm text-light-primary whitespace-nowrap">
                      {txn.id}
                    </td>
                    <td className="p-4">
                      {txn.doctorName.replace(', MD', '')} ({txn.specialty})
                    </td>
                    <td className="p-4 whitespace-nowrap">{txn.date}</td>
                    <td className="p-4">{txn.method}</td>
                    <td className="p-4 tabular-nums whitespace-nowrap">
                      ${txn.amount.toFixed(2)}
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedReceipt(txn)}
                        className="font-label text-label-md text-light-primary hover:underline"
                      >
                        Download Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
        >
          <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-8 border border-light-outline-variant shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-outline-variant/40 pb-3">
              <h3
                id="receipt-modal-title"
                className="font-headline text-headline-sm text-light-on-surface"
              >
                MediConnect Payment Receipt
              </h3>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                aria-label="Close receipt modal"
                className="w-9 h-9 rounded-full bg-light-surface-container-low flex items-center justify-center hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
              <p>
                <strong className="text-light-on-surface">Receipt ID:</strong>{' '}
                <span className="font-mono text-mono-sm text-light-primary">
                  {selectedReceipt.id}
                </span>
              </p>
              <p>
                <strong className="text-light-on-surface">Provider:</strong>{' '}
                {selectedReceipt.doctorName}
              </p>
              <p>
                <strong className="text-light-on-surface">Date:</strong> {selectedReceipt.date}
              </p>
              <p>
                <strong className="text-light-on-surface">Method:</strong> {selectedReceipt.method}
              </p>
              <p>
                <strong className="text-light-on-surface">Amount Paid:</strong>{' '}
                <span className="text-light-primary font-title tabular-nums">
                  ${selectedReceipt.amount.toFixed(2)}
                </span>
              </p>
            </div>
            <p className="font-body text-body-sm text-light-secondary">
              Status: {selectedReceipt.status}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleDownloadTxt(selectedReceipt)}
                className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
              >
                Save Receipt (.txt)
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
