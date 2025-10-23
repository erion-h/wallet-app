'use client';

import { useParams, useRouter } from 'next/navigation';
import walletData from '@/data/transactions.json';
import { format } from 'date-fns';

export default function TransactionDetail() {
  const params = useParams();
  const router = useRouter();
  const id = parseInt(params.id as string);

  const transaction = walletData.transactions.find(t => t.id === id);

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Transaction not found</p>
          <button
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = format(new Date(transaction.date), 'M/d/yy, h:mm a');

  return (
    <div className="min-h-screen ">
      <div className="max-w-md mx-auto">
        <div className="px-4 py-4 flex items-center">
          <button
            onClick={() => router.push('/')}
            className="text-blue-500 hover:text-blue-600 flex items-center cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-16 text-center">
          <p className="text-7xl font-bold mb-6 text-gray-900">
            ${transaction.amount.toFixed(2)}
          </p>
          <p className="text-xl text-gray-800 mb-2 font-medium">{transaction.name}</p>
          <p className="text-sm text-gray-500">{formattedDate}</p>
        </div>

        <div className="mt-4 mx-4 bg-white rounded-2xl overflow-hidden px-1.5">
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex flex-col justify-between items-start">
              <span className="text-black font-bold">Status: {transaction.status}</span>
            <p className="text-sm text-gray-500">{transaction.cardType}</p>
            </div>
          </div>
      
          <div className="px-6 py-5 flex justify-between items-center">
            <span className="text-black font-bold">Total</span>
            <span className="font-bold text-xl text-gray-900">${transaction.amount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
