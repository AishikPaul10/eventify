import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Tag, ArrowLeft, ShieldCheck, Ticket } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../components/AuthProvider';

// Reusing MOCK_EVENTS for simplicity in this demo. 
// In a real app, I'd move this to a shared context or store or fetch from API.
const MOCK_EVENTS = [
    {
        id: 1,
        title: "Neon Nights Festival",
        description: "An electrifying night of synthwave and cyber-pop featuring top artists from around the globe. Experience the future of music with immersive light shows and holographic performances.",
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

export default function EventDetail() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [purchaseState, setPurchaseState] = useState('idle'); // idle, purchasing, purchased

    useEffect(() => {
        // Simulate fetch
        const found = MOCK_EVENTS.find(e => e.id === Number(id));
        setEvent(found);
    }, [id]);

    const { user } = useAuth();
    const navigate = useNavigate();

    const handlePurchase = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setPurchaseState('purchasing');

        try {
            // 1. Ensure event exists in DB (Upsert) - critical for Foreign Key
            const { error: eventError } = await supabase
                .from('events')
                .upsert({
                    id: event.id,
                    title: event.title,
                    description: event.description || '',
                    date: event.date, // Ensure ISO string
                    location: event.location,
                    price: event.price,
                    artist_name: event.artist_name,
                    image_url: event.image_url
                });

            if (eventError) throw eventError;

            // 2. Insert Ticket
            const { error: ticketError } = await supabase
                .from('tickets')
                .insert([
                    {
                        user_id: user.id,
                        event_id: event.id,
                        status: 'valid'
                    }
                ]);

            if (ticketError) throw ticketError;

            setPurchaseState('purchased');
        } catch (error) {
            console.error('Purchase failed:', error);
            alert('Purchase failed: ' + error.message);
            setPurchaseState('idle');
        }
    };

    if (!event) return <div className="p-20 text-center text-white">Loading...</div>;

    return (
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
            <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Events
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl bg-surface">
                    <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center">
                    <div className="flex items-center space-x-2 text-primary font-bold tracking-wide uppercase text-sm mb-4">
                        <Tag className="w-4 h-4" />
                        <span>{event.artist_name}</span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">{event.title}</h1>

                    <div className="space-y-4 mb-8 text-lg text-gray-300">
                        <div className="flex items-center">
                            <Calendar className="w-6 h-6 mr-3 text-primary" />
                            <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center">
                            <MapPin className="w-6 h-6 mr-3 text-primary" />
                            <span>{event.location}</span>
                        </div>
                    </div>

                    <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                        {event.description}
                    </p>

                    <div className="bg-surface p-6 rounded-xl border border-gray-700">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-400">Total Price</span>
                            <span className="text-3xl font-bold text-white">${event.price}</span>
                        </div>

                        {purchaseState === 'purchased' ? (
                            <div className="text-center bg-green-500/10 rounded-lg p-4 border border-green-500/20">
                                <ShieldCheck className="w-12 h-12 text-green-500 mx-auto mb-2" />
                                <h3 className="text-lg font-bold text-white">Ticket Purchased!</h3>
                                <p className="text-sm text-gray-400 mb-4">You can find it in your wallet.</p>
                                <Link to="/wallet" className="text-primary hover:text-white font-medium">Go to Wallet &rarr;</Link>
                            </div>
                        ) : (
                            <button
                                onClick={handlePurchase}
                                disabled={purchaseState === 'purchasing'}
                                className="w-full bg-primary hover:bg-blue-500 text-white font-bold py-4 rounded-lg text-lg shadow-lg shadow-blue-500/30 transition-all transform hover:scale-[1.02]"
                            >
                                {purchaseState === 'purchasing' ? 'Processing...' : `Purchase Ticket for $${event.price}`}
                            </button>
                        )}

                        <p className="text-center text-xs text-gray-500 mt-4">
                            Secure payment powered by Eventify Secure
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
