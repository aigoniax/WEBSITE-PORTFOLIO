import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram } from 'lucide-react';
import Footer from '../components/Footer';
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
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        });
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

        emailjs.send(
            'service_mnbaivl',
            'template_at0a1tc',
            templateParams,
            'Sm73OB1zxE1cjibi2'
        )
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
        {
        icon: Mail,
        title: 'Email',
        value: 'i.ashley0330@gmail.com',
        link: 'https://mail.google.com/mail/?view=cm&to=i.ashley0330@gmail.com'
        },
        {
        icon: Phone,
        title: 'Phone',
        value: '+63 926 154 0612',
        link: 'tel:+639261540612'
        },
        {
        icon: Instagram,
        title: 'Instagram',
        value: '@carrydashes',             
        link: 'https://instagram.com/carrydashes' 
        },
        {
        icon: MapPin,
        title: 'Location',
        value: 'Cebu, Philippines',
        link: null
        }
    ];

    return (
        <>
        <div className="flex-grow flex items-center py-4 px-4 pt-20 pb-2">
            <div className="max-w-6xl mx-auto w-full">
            
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-ocean-primary mb-3">
                Get In Touch
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-ocean-primary to-ocean-accent mx-auto rounded-full mb-3"></div>
                <p className="text-sm text-ocean-text/70 max-w-2xl mx-auto">
                Have a project in mind? Let's work together to bring your ideas to life
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                
                <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-bold text-ocean-primary mb-4">Send Me a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                    <label htmlFor="name" className="block text-ocean-text font-medium mb-1 text-sm">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your Name"
                        className="w-full px-4 py-2 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all text-sm"
                    />
                    </div>

                    <div>
                    <label htmlFor="email" className="block text-ocean-text font-medium mb-1 text-sm">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-2 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all text-sm"
                    />
                    </div>

                    <div>
                    <label htmlFor="subject" className="block text-ocean-text font-medium mb-1 text-sm">
                        Subject
                    </label>
                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Project Inquiry"
                        className="w-full px-4 py-2 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all text-sm"
                    />
                    </div>

                    <div>
                    <label htmlFor="message" className="block text-ocean-text font-medium mb-1 text-sm">
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="3"
                        placeholder="Tell me about your project..."
                        className="w-full px-4 py-2 glass-dark rounded-xl text-ocean-text placeholder-ocean-text/50 focus:outline-none focus:ring-2 focus:ring-ocean-primary transition-all resize-none text-sm"
                    ></textarea>
                    </div>

                    <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full px-6 py-3 bg-gradient-to-r from-ocean-primary to-ocean-accent text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                    >
                    {status === 'sending' ? (
                        'Sending...'
                    ) : status === 'success' ? (
                        '✓ Message Sent!'
                    ) : status === 'error' ? (
                        '✗ Failed. Try Again.'
                    ) : (
                        <>
                        <Send size={18} />
                        <span>Send Message</span>
                        </>
                    )}
                    </button>
                </form>
                </div>

                <div className="space-y-4">
                <div className="glass rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-ocean-primary mb-4">Contact Information</h2>
                    <p className="text-ocean-text/70 mb-4 leading-relaxed text-sm">
                    Feel free to reach out through any of these channels.
                    </p>
                    
                    <div className="space-y-4">
                    {contactInfo.map((info, index) => {
                        const IconComponent = info.icon;
                        return (
                        <div key={index} className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ocean-primary to-ocean-accent flex items-center justify-center flex-shrink-0">
                            <IconComponent size={20} className="text-white" />
                            </div>
                            <div>
                            <h3 className="font-semibold text-ocean-text text-sm mb-1">{info.title}</h3>
                            {info.link ? (
                                <a 
                                href={info.link}
                                className="text-ocean-primary hover:text-ocean-accent transition-colors text-sm"
                                >
                                {info.value}
                                </a>
                            ) : (
                                <p className="text-ocean-text/70 text-sm">{info.value}</p>
                            )}
                            </div>
                        </div>
                        );
                    })}
                    </div>
                </div>

                <div className="glass rounded-2xl p-6 text-center">
                    <h3 className="text-lg font-bold text-ocean-primary mb-3">
                    Let's Build Something Great
                    </h3>
                    <p className="text-ocean-text/70 mb-4 text-sm">
                    I'm currently available for freelance projects
                    </p>
                    <div className="inline-block px-5 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full font-semibold text-sm">
                    Available for Work
                    </div>
                </div>
                </div>

            </div>

            </div>
        </div>
        <Footer />
        </>
    );
};

export default Contact;