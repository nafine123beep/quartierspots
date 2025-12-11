import React from 'react';
import Link from 'next/link';

type SpotCardProps = {
    id: number;
    name: string;
    description: string;
    category: string;
    image: string; // <--- Neu: Das Bild kommt dazu
};

export default function SpotCard({ id, name, description, category, image }: SpotCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col h-full">
            {/* Neu: Bildbereich */}
            <div className="h-48 overflow-hidden relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
                <span className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                    {category}
                </span>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold mb-2 text-gray-800">
                    {name}
                </h2>
                <p className="text-gray-600 text-sm mb-4 flex-grow">
                    {description}
                </p>

                <Link
                    href={`/spots/${id}`}
                    className="bg-gray-100 text-gray-800 px-4 py-2 rounded text-sm hover:bg-gray-200 font-medium w-full text-center block mt-auto"
                >
                    Details ansehen
                </Link>
            </div>
        </div>
    );
}