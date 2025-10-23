'use client';

import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAppleAlt, faCreditCard, faStore, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import walletData from '@/data/transactions.json';
import { calculateDailyPoints } from '@/utils/points';
import { formatTransactionDate } from '@/utils/date';

const iconColors = [
  'bg-slate-700',
  'bg-gray-700',
  'bg-zinc-700',
  'bg-neutral-700',
  'bg-stone-700',
];

const iconMap: { [key: string]: any } = {
  'Apple': faAppleAlt,
  'Payment': faCreditCard,
  'IKEA': faStore,
  'Target': faShoppingCart,
  'Walmart': faShoppingCart,
  'Airalo': faCreditCard,
};

function getRandomColor(id: number) {
  return iconColors[id % iconColors.length];
}

function getIcon(name: string) {
  return iconMap[name] || faCreditCard;
}

export default function Home() {
  const { cardBalance, cardLimit, seasonStartDate, transactions } = walletData;
  const available = cardLimit - cardBalance;
  const dailyPoints = calculateDailyPoints(seasonStartDate);

  const displayedTransactions = transactions.slice(0, 10);

  return (
    <div className="min-h-screen bg-gray-100 pb-8">
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="grid grid-cols-2 gap-4">

        <div className='flex flex-col gap-4'>
          <div className="bg-white rounded-2xl px-6 py-2">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h2 className="text-sm text-black font-semibold">Card Balance</h2>
                <p className="text-4xl font-bold text-gray-900">${cardBalance.toFixed(2)}</p>
                <p className="text-sm text-gray-600">
                  ${available.toFixed(2)} Available
                </p>
              </div>
             
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-sm text-black font-bold">Daily Points</h2>
                <p className="text-md font-medium text-gray-500">{dailyPoints}</p>
              </div>
              
            </div>
          </div>
        </div>

        <div className='rounded-2xl bg-white flex flex-col justify-between items-center p-6'>
           <div className="w-full text-left">
              <p className="text-sm font-semibold text-gray-800">No Payment Due</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                You&apos;ve paid your<br />September balance.
              </p>
            </div>
            <div className='w-full flex justify-end'>
              <div className="w-16 h-16 bg-gray-100 border border-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
        </div>
        </div>
        <div className="overflow-hidden">
          <div className="py-4">
            <h2 className="text-xl font-bold text-gray-900">Latest Transactions</h2>
          </div>
          <div className="rounded-2xl bg-white divide-y divide-gray-100">
            {displayedTransactions.map((transaction) => {
              const txType = transaction.type as 'payment' | 'credit';
              const percentage = transaction.pending ? '3%' : '2%';

              return (
                <Link
                  key={transaction.id}
                  href={`/transactions/${transaction.id}`}
                  className="flex items-center px-5 py-4 hover:bg-gray-50 transition-colors active:bg-gray-100"
                >
                  <div className={`w-14 h-14 rounded-xl ${getRandomColor(transaction.id)} flex items-center justify-center mr-4 shrink-0 shadow-sm`}>
                    <FontAwesomeIcon
                      icon={getIcon(transaction.name)}
                      className="text-white text-xl"
                    />
                  </div>
                  <div className="flex-1 min-w-0 mr-3">
                    <div className="flex justify-between items-baseline mb-1">
                      <p className="font-semibold text-gray-900 text-base">
                        {transaction.name}
                      </p>
                      <div className="flex items-baseline gap-2 shrink-0">
                        <p className={`font-semibold text-base ${
                          txType === 'payment' ? 'text-black' : 'text-black'
                        }`}>
                          {txType === 'payment' ? '+' : ''}${transaction.amount.toFixed(2)}
                        </p>
                       

                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                      <p className="text-sm text-gray-500 truncate leading-snug">
                        {transaction.pending && 'Pending - '}
                        {transaction.description}
                      </p>
                      {txType === 'credit' && (
                        <span className="text-xs text-gray-400 bg-gray-100 p-0.5 px-1 rounded-md">{percentage}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-400">
                        {formatTransactionDate(transaction.date)}
                      </p>
                     
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
