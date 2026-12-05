import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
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
        { icon: Linkedin,  title: 'LinkedIn',  value: 'Ashley Igonia',            link: 'https://www.linkedin.com/in/ashley-igonia-418b6344b' },
        { icon: Instagram, title: 'Instagram', value: '@carrydashes',             link: 'https://instagram.com/carrydashes' },
        { icon: MapPin,    title: 'Location',  value: 'Cebu, Philippines',        link: null },
    ];

    const fields = [
        { id: 'name',    label: 'Name',    type: 'text',  placeholder: 'Your name' },
        { id: 'email',   label: 'Email',   type: 'email', placeholder: 'your.email@example.com' },
        { id: 'subject', label: 'Subject', type: 'text',  placeholder: "What's this about?" },
    ];

    return (
        <div className="page flex-1 flex flex-col justify-center">
            <PageHeader
                title="Get In Touch"
                subtitle="Have an opportunity, a project, or a question? Send me a message and I'll get back to you."
            />

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">

                <div className="card p-6 sm:p-8 enter" style={{ '--i': 3 }}>
                    <h2 className="section-title mb-6">Send Me a Message</h2>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {fields.map((f) => (
                            <div key={f.id}>
                                <label htmlFor={f.id} className="block font-medium mb-2">{f.label}</label>
                                <input
                                    type={f.type} id={f.id} name={f.id}
                                    value={formData[f.id]} onChange={handleChange}
                                    required placeholder={f.placeholder}
                                    className="field"
                                />
                            </div>
                        ))}
                        <div>
                            <label htmlFor="message" className="block font-medium mb-2">Message</label>
                            <textarea
                                id="message" name="message"
                                value={formData.message} onChange={handleChange}
                                required rows="5"
                                placeholder="Write your message here"
                                className="field resize-none"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {status === 'sending' ? 'Sending…' :
                                status === 'success' ? 'Message sent' :
                                status === 'error'   ? "Couldn't send. Try again or email me directly." :
                                <><Send size={18} /><span>Send message</span></>}
                        </button>
                        <p className="sr-only" role="status" aria-live="polite">
                            {status === 'success' ? 'Message sent' : status === 'error' ? 'Message failed to send' : ''}
                        </p>
                    </form>
                </div>

                <div className="flex flex-col gap-6 sm:gap-8">
                    <div className="card p-6 sm:p-8 enter" style={{ '--i': 4 }}>
                        <h2 className="section-title mb-2">Contact Information</h2>
                        <p className="mb-6" style={{ color: 'var(--ink-muted)' }}>
                            Reach me through any of these channels.
                        </p>
                        <ul className="space-y-5">
                            {contactInfo.map((info) => {
                                const Icon = info.icon;
                                return (
                                    <li key={info.title} className="flex items-center gap-4">
                                        <div className="icon-tile"><Icon size={21} /></div>
                                        <div className="min-w-0">
                                            <h3 className="font-sans font-medium text-base" style={{ color: 'var(--ink)' }}>{info.title}</h3>
                                            {info.link ? (
                                                <a href={info.link} target="_blank" rel="noopener noreferrer"
                                                    className="break-words transition-colors hover:underline"
                                                    style={{ color: 'var(--accent)' }}>
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p style={{ color: 'var(--ink-muted)' }}>{info.value}</p>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="card p-6 sm:p-8 text-center flex-1 flex flex-col items-center justify-center enter" style={{ '--i': 5 }}>
                        <span className="tag-gold mb-4" style={{ color: 'var(--green-text)', background: 'rgba(34,197,94,0.08)', borderColor: 'rgba(34,197,94,0.3)' }}>
                            <span className="status-dot" />
                            Available for work
                        </span>
                        <h3 className="section-title mb-2">Let's Work Together</h3>
                        <p style={{ color: 'var(--ink-muted)', maxWidth: '26rem' }}>
                            I'm open to internships, entry-level roles, and project collaborations.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Contact;
