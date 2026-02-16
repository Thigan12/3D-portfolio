import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const videos = [
    { title: 'The Midnight Waltz', length: '04:15' },
    { title: 'Cyberpunk Solo', length: '02:30' },
    { title: 'Rainy Day Improvisation', length: '03:45' },
    { title: 'Grand Finale 2023', length: '08:12' },
];

export default function Gallery() {
    return (
        <section className="section" id="gallery">
            <h2 style={{ fontSize: '3rem', marginBottom: '50px' }}>Performances</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                width: '100%',
                maxWidth: '1200px'
            }}>
                {videos.map((vid, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="glass-card"
                        style={{
                            height: '250px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                            background: 'linear-gradient(45deg, #111, #222)'
                        }}
                    >
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            fontSize: '0.8rem',
                            color: 'var(--secondary)'
                        }}>
                            {vid.length}
                        </div>
                        <Play size={48} strokeWidth={1} style={{ marginBottom: '20px', color: 'var(--accent)' }} />
                        <h3>{vid.title}</h3>
                        <p style={{ color: 'var(--secondary)', marginTop: '10px' }}>Watch Video</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
