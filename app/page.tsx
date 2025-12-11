import React from 'react';
import SpotCard from '@/components/SpotCard';
import { spots } from './data';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Quartierspots 📍</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {spots.map((spot) => (
          <SpotCard key={spot.id} {...spot} />
        ))}
      </div>
    </main>
  );
}