import { QrCode, Download, Share2, Copy } from 'lucide-react';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';
import { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthProvider';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Wallet() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchTickets = async () => {
      try {
        // Fetch tickets and join with events table
        const { data, error } = await supabase
          .from('tickets')
          .select(`
                        id,
                        ticket_code,
                        status,
                        events (
                            title,
                            date,
                            location,
                            artist_name
                        )
                    `)
          .eq('user_id', user.id)
          .eq('status', 'valid'); // Optional: show only valid tickets

        if (error) throw error;
        setTickets(data || []);
      } catch (error) {
        console.error('Error fetching tickets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [user, navigate]);

  // --- PDF Download Handler ---
  const handleDownloadPDF = async (ticket) => {
    const element = document.getElementById(`ticket-content-${ticket.id}`);
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#1e293b',
        useCORS: true
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 180;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 15, 20, imgWidth, imgHeight);
      pdf.save(`ticket-${ticket.ticket_code}.pdf`);

    } catch (error) {
      console.error("PDF Generation failed:", error);
      alert("Failed to generate PDF.");
    }
  };

  // --- Share Handler (Native -> WhatsApp -> Clipboard) ---
  const handleShare = async (ticket) => {
    const eventTitle = ticket.events?.title || 'Event';
    const eventDate = new Date(ticket.events?.date).toLocaleDateString();
    const eventLocation = ticket.events?.location || 'Unknown Location';

    const shareData = {
      title: `Ticket: ${eventTitle}`,
      text: `Join me at ${eventTitle}!\nDate: ${eventDate}\nLocation: ${eventLocation}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        console.log("Native share dismissed");
      }
    }

    const encodedText = encodeURIComponent(`${shareData.text}\n${shareData.url}`);
    const whatsAppUrl = `https://wa.me/?text=${encodedText}`;
    window.open(whatsAppUrl, '_blank');
  };

  const handleCopyLink = async (ticket) => {
    const eventTitle = ticket.events?.title || 'a great event';
    const textToCopy = `I'm going to ${eventTitle}! Check it out: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      alert("Ticket details copied!");
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (loading) return <div className="text-white text-center mt-20">Loading tickets...</div>;

  if (tickets.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Wallet</h1>
        <p className="text-gray-400 mb-8">You haven't purchased any tickets yet.</p>
        <button onClick={() => navigate('/')} className="text-primary hover:text-white underline">
          Browse Events
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Wallet</h1>
        <p className="text-gray-400">Access and manage your {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {tickets.map(ticket => (
          <div key={ticket.id} className="flex flex-col">
            {/* Printable Ticket Area */}
            <div
              id={`ticket-content-${ticket.id}`}
              className="bg-surface rounded-2xl overflow-hidden border border-gray-700 shadow-xl relative group"
            >
              <div className="h-2 bg-gradient-to-r from-primary to-purple-500" />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-1">{ticket.events?.title}</h3>
                <p className="text-primary font-medium mb-6 uppercase tracking-wider text-xs">General Admission</p>

                <div className="space-y-3 mb-8 border-b border-gray-700 pb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date</span>
                    <span className="text-gray-200 font-medium">
                      {new Date(ticket.events?.date).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Time</span>
                    <span className="text-gray-200 font-medium">
                      {new Date(ticket.events?.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location</span>
                    <span className="text-gray-200 font-medium text-right">{ticket.events?.location}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className="bg-white p-4 rounded-xl">
                    <QrCode className="w-32 h-32 text-black" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 uppercase">Ticket Code</p>
                    <p className="text-white font-mono tracking-widest text-sm">{ticket.ticket_code}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-gray-900/50 p-4 flex justify-between items-center border-t border-gray-800 rounded-b-2xl mt-1">
              <button
                onClick={() => handleDownloadPDF(ticket)}
                className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>PDF</span>
              </button>

              <div className="flex space-x-4">
                <button
                  onClick={() => handleShare(ticket)}
                  className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>

                <button
                  onClick={() => handleCopyLink(ticket)}
                  className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors"
                  title="Copy to Clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
