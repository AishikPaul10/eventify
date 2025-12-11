export default function Footer() {
    return (
        <footer className="bg-surface mt-auto border-t border-gray-700">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-lg font-bold text-white">Eventify</span>
                        <p className="text-gray-400 text-sm mt-1">
                            Where artists meet audiences and tickets find hands.
                        </p>
                    </div>
                    <div className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} Eventify. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
}
