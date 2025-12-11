'use client'; // <--- Das behebt den roten Fehler im Browser!

import React from 'react';

export default function AddSpot() {
    return (
        <main className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Neuen Spot vorschlagen 📝</h1>
                <form className="space-y-6">
                    {/* ... hier deine Felder ... */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name des Ortes</label>
                        <input type="text" className="w-full border border-gray-300 rounded p-2" />
                    </div>
                    <button type="button" onClick={() => alert("Gesendet!")} className="bg-blue-600 text-white p-2 rounded">
                        Senden
                    </button>
                </form>
            </div>
        </main>
    );
}