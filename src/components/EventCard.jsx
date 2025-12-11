import { Calendar, MapPin, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
    return (
        <div className="bg-surface rounded-xl overflow-hidden shadow-lg border border-gray-700 hover:border-primary transition-all duration-300 transform hover:-translate-y-1">
            <div className="relative h-48 w-full">
                <img
                    src={event.image_url || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80'}
                    alt={event.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    ${event.price}
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-white">{event.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>

                <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-gray-300">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                        <MapPin className="w-4 h-4 mr-2 text-primary" />
                        <span>{event.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                        <Tag className="w-4 h-4 mr-2 text-primary" />
                        <span>{event.artist_name}</span>
                    </div>
                </div>

                <Link
                    to={`/event/${event.id}`}
                    className="block w-full text-center bg-white/10 hover:bg-primary text-white py-3 rounded-lg font-medium transition-colors"
                >
                    Get Tickets
                </Link>
            </div>
        </div>
    );
}
