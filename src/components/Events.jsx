import { motion } from 'framer-motion';

const events = [
    { date: 'SEP 2024', name: 'Royal Opera House', location: 'London, UK', status: 'Coming Soon' },
    { date: 'JUN 2024', name: 'Summer Solstice Residency', location: 'Berlin, DE', status: 'Upcoming' },
    { date: 'APR 2024', name: 'Met Gala Opening Performance', location: 'New York, USA', status: 'Completed' },
    { date: 'JAN 2024', name: 'Urban Flow Championship', location: 'Tokyo, JP', status: 'Completed' },
];

export default function Events() {
    return (
        <section className="section" id="events">
            <h2 style={{ fontSize: '3rem', marginBottom: '50px' }}>Global Stage</h2>
            <div style={{ width: '100%', maxWidth: '900px' }}>
                {events.map((event, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card"
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '20px',
                            padding: '20px 40px'
                        }}
                    >
                        <div>
                            <p style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{event.date}</p>
                            <h3>{event.name}</h3>
                            <p style={{ color: 'var(--secondary)' }}>{event.location}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{
                                padding: '5px 15px',
                                borderRadius: '20px',
                                background: event.status === 'Completed' ? '#333' : '#8e44ad',
                                fontSize: '0.8rem'
                            }}>
                                {event.status}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
