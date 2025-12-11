import { Link } from 'react-router-dom';
import { Ticket, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../components/AuthProvider';

export default function Navbar() {
    const { user, signOut } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-surface border-b border-gray-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <Ticket className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                            Eventify
                        </span>
                    </Link>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link to="/" className="hover:text-primary px-3 py-2 rounded-md transition-colors">Home</Link>
                            {user && (
                                <Link to="/wallet" className="hover:text-primary px-3 py-2 rounded-md transition-colors">My Wallet</Link>
                            )}
                            <Link to="/contact" className="hover:text-primary px-3 py-2 rounded-md transition-colors">Contact</Link>

                            {user ? (
                                <div className="ml-4 flex items-center space-x-4">
                                    <Link to="/profile" className="hover:text-primary px-3 py-2 rounded-md transition-colors">Profile</Link>
                                </div>
                            ) : (
                                <Link to="/login" className="ml-4 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors font-medium">Login</Link>
                            )}
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        {user && (
                            <Link to="/wallet" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">My Wallet</Link>
                        )}
                        <Link to="/contact" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Contact</Link>
                        {user ? (
                            <Link to="/profile" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Profile</Link>
                        ) : (
                            <Link to="/login" className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
