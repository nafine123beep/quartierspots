import React from 'react';
import Link from 'next/link';
import { spots } from '../../data'; // Wir importieren die Daten (wir müssen zwei Ordner hoch: ../../)

export default async function SpotDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Wir suchen in der Liste den Spot, dessen ID mit der URL-ID übereinstimmt
    // Number(id) wandelt den Text "1" in die Zahl 1 um
    const spot = spots.find((s) => s.id === Number(id));

    // Falls jemand eine ID eingibt, die es nicht gibt (z.B. /spots/999)
    if (!spot) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Spot nicht gefunden 😕</h1>
                    <Link href="/" className="text-blue-500 hover:underline">Zurück zur Startseite</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-8 bg-gray-100 font-sans">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">

                {/* Neu: Großes Bild ganz oben */}
                <div className="h-64 w-full relative">
                    <img
                        src={spot.image}
                        alt={spot.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="p-8">
                    <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block text-sm">
                        &larr; Zurück zur Übersicht
                    </Link>

                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-3xl font-bold text-gray-800">{spot.name}</h1>
                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded uppercase">
                            {spot.category}
                        </span>
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        {spot.description}
                    </p>

                    <div className="p-4 bg-gray-50 rounded border border-gray-100">
                        <h3 className="font-bold text-gray-700 mb-2">Infos</h3>
                        <ul className="text-sm text-gray-600 space-y-1">
                            <li>📍 500m entfernt</li>
                            <li>⏱️ Geöffnet: 24/7</li>
                            <li>⭐️ Bewertung: 4.5/5</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}