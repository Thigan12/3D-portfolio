import { motion } from 'framer-motion';

export default function About() {
    return (
        <section className="section" id="about">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="glass-card"
                style={{ maxWidth: '800px', textAlign: 'center' }}
            >
                <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>The Art of Motion</h2>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--secondary)' }}>
                    With over a decade of stage experience, Aria Chen blends contemporary fluidity
                    with urban intensity. Dancing isn't just movement; it's a dialogue between
                    the soul and the stage. From the grand theaters of London to the raw energy
                    of New York's streets, every performance is a story.
                </p>
            </motion.div>
        </section>
    );
}
