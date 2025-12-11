import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
    const form = useRef();
    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            setStatus('success');
            setFormData({ firstName: '', email: '', message: '' });
            e.target.reset(); // Clear HTML form as well
        } catch (error) {
            console.error('Error submitting form:', error);
            setStatus('error');
            setErrorMessage(error.text || 'Failed to send message');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
            <div className="mx-auto max-w-2xl text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Contact Us</h2>
                <p className="mt-2 text-lg leading-8 text-gray-400">
                    Have a question about an event or want to feature your own?
                </p>
            </div>

            <div className="mx-auto max-w-xl bg-surface p-8 rounded-2xl border border-gray-700">
                {status === 'success' ? (
                    <div className="text-center py-12">
                        <div className="bg-green-500/10 text-green-500 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                        <p className="text-gray-400">We'll get back to you shortly.</p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="mt-6 text-primary hover:text-white"
                        >
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-300">
                                Name
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="firstName"
                                    id="name"
                                    required
                                    className="block w-full rounded-md border-0 bg-white/5 py-2 pl-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-300">
                                Email
                            </label>
                            <div className="mt-2">
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    required
                                    className="block w-full rounded-md border-0 bg-white/5 py-2 pl-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium leading-6 text-gray-300">
                                Message
                            </label>
                            <div className="mt-2">
                                <textarea
                                    name="message"
                                    id="message"
                                    rows={4}
                                    required
                                    className="block w-full rounded-md border-0 bg-white/5 py-2 pl-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className="flex w-full justify-center rounded-md bg-primary px-3 py-2 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {status === 'submitting' ? 'Sending...' : 'Send Message'}
                        </button>
                        {status === 'error' && (
                            <p className="text-red-500 text-center text-sm mt-2">
                                Error: {errorMessage}
                            </p>
                        )}
                    </form>
                )}
            </div>
        </div>
    );
}
