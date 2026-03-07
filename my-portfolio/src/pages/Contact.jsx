import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
        };
        emailjs.send('service_mnbaivl', 'template_at0a1tc', templateParams, 'Sm73OB1zxE1cjibi2')
            .then(() => {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
                setTimeout(() => setStatus(''), 3000);
            })
            .catch(() => {
                setStatus('error');
                setTimeout(() => setStatus(''), 3000);
            });
    };

    const contactInfo = [
        { icon: Mail,      title: 'Email',     value: 'i.ashley0330@gmail.com',  link: 'https://mail.google.com/mail/?view=cm&to=i.ashley0330@gmail.com' },
        { icon: Phone,     title: 'Phone',     value: '+63 926 154 0612',         link: 'tel:+639261540612' },
        { icon: Instagram, title: 'Instagram', value: '@carrydashes',             link: 'https://instagram.com/carrydashes' },
        { icon: MapPin,    title: 'Location',  value: 'Cebu, Philippines',        link: null },
    ];

    return (
        <div className="min-h-screen flex flex-col justify-center py-10 px-8">
            <div className="max-w-6xl mx-auto w-full">

                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-ocean-primary mb-4">
                        Get In Touch
                    </h1>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full mb-4"></div>
                    <p className="text-base text-ocean-text/70 max-w-2xl mx-auto">
                        Have a project in mind? Let's work together to bring your ideas to life
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">

                    <div className="glass rounded-2xl p-8" style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.1)' }}>
                        <h2 className="text-2xl font-bold text-ocean-primary mb-6">Send Me a Message</h2>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-ocean-text font-medium mb-2">Name</label>
                                <input
                                    type="text" id="name" name="name"
                                    value={formData.name} onChange={handleChange}
                                    required placeholder="Your Name"
                                    className="w-full px-4 py-3 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-ocean-text font-medium mb-2">Email</label>
                                <input
                                    type="email" id="email" name="email"
                                    value={formData.email} onChange={handleChange}
                                    required placeholder="your.email@example.com"
                                    className="w-full px-4 py-3 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-ocean-text font-medium mb-2">Subject</label>
                                <input
                                    type="text" id="subject" name="subject"
                                    value={formData.subject} onChange={handleChange}
                                    required placeholder="Project Inquiry"
                                    className="w-full px-4 py-3 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-ocean-text font-medium mb-2">Message</label>
                                <textarea
                                    id="message" name="message"
                                    value={formData.message} onChange={handleChange}
                                    required rows="5"
                                    placeholder="Tell me about your project..."
                                    className="w-full px-4 py-3 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full px-6 py-4 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{ background: 'linear-gradient(135deg, #722F37, #9B3A44)' }}
                            >
                                {status === 'sending' ? 'Sending...' :
                                 status === 'success' ? '✓ Message Sent!' :
                                 status === 'error'   ? '✗ Failed. Try Again.' :
                                 <><Send size={18} /><span>Send Message</span></>}
                            </button>
                        </form>
                    </div>

                    <div className="space-y-6">
                        <div className="glass rounded-2xl p-8" style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.1)' }}>
                            <h2 className="text-2xl font-bold text-ocean-primary mb-2">Contact Information</h2>
                            <p className="text-ocean-text/70 mb-6 leading-relaxed">
                                Feel free to reach out through any of these channels.
                            </p>
                            <div className="space-y-5">
                                {contactInfo.map((info, index) => {
                                    const IconComponent = info.icon;
                                    return (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ocean-primary to-ocean-accent flex items-center justify-center flex-shrink-0">
                                                <IconComponent size={22} className="text-white" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-ocean-text mb-0.5">{info.title}</h3>
                                                {info.link ? (
                                                    <a href={info.link} target="_blank" rel="noopener noreferrer"
                                                        className="text-ocean-primary hover:text-ocean-accent transition-colors">
                                                        {info.value}
                                                    </a>
                                                ) : (
                                                    <p className="text-ocean-text/70">{info.value}</p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-8 text-center" style={{ boxShadow: '0 8px 48px rgba(114, 47, 55, 0.1)' }}>
                            <h3 className="text-xl font-bold text-ocean-primary mb-3">Let's Build Something Great</h3>
                            <p className="text-ocean-text/70 mb-5">I'm currently available for freelance projects</p>
                            <div className="inline-block px-6 py-2.5 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full font-semibold">
                                Available for Work
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;