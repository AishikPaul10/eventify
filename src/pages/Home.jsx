import { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { supabase } from '../lib/supabase';

// Mock data for initial dev
const MOCK_EVENTS = [
    {
        id: 1,
        title: "Neon Nights Festival",
        description: "An electrifying night of synthwave and cyber-pop featuring top artists from around the globe.",
        date: "2024-03-15",
        location: "Cyber Arena, Neo City",
        price: 45,
        artist_name: "The Midnight",
        image_url: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
        id: 2,
        title: "Acoustic Woods",
        description: "Intimate acoustic sessions in the heart of the ancient forest.",
        date: "2024-04-20",
        location: "Whispering Pines",
        price: 30,
        artist_name: "Sarah Jarosz",
        image_url: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
        id: 3,
        title: "Techno Bunker",
        description: "Underground techno vibes till dawn. Strictly vinyl only.",
        date: "2024-02-28",
        location: "Sector 7 Basement",
        price: 25,
        artist_name: "Dettmann",
        image_url: "https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    }
];

export default function Home() {
    const [events, setEvents] = useState(MOCK_EVENTS);

    // In a real scenario, fetch from Supabase
    // useEffect(() => {
    //   const fetchEvents = async () => {
    //     const { data, error } = await supabase.from('events').select('*');
    //     if (data) setEvents(data);
    //   };
    //   fetchEvents();
    // }, []);

    return (
        <div className="space-y-16 pb-16">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-surface py-20 sm:py-32">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411177-273791883621?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center text-white">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
                        Where artists meet audiences <br /> and tickets find hands.
                    </h1>
                    <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-300">
                        Eventify is the premier platform for discovering independent artists and booking spots at the most exclusive intimate gigs in town.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a href="#events" className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all">
                            Explore Events
                        </a>
                        <a href="/contact" className="text-sm font-semibold leading-6 text-white hover:text-primary transition-colors">
                            Contact Organizer <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Artist Spotlight / Events Grid */}
            <div id="events" className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Artist Spotlight</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </div>
        </div>
    );
}
