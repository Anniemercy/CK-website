import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import watches from '../data/watches.json';
import WatchCard from '../components/WatchCard';

const Home = () => {
    const featuredWatches = watches.slice(0, 3);

    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=2000"
                        alt="CK Hero"
                        className="w-full h-full object-cover grayscale"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                </div>

                <div className="relative z-10 text-center text-white px-6">
                    <motion.h2
                        initial={{ opacity: 0, letterSpacing: '0.5em' }}
                        animate={{ opacity: 1, letterSpacing: '0.2em' }}
                        transition={{ duration: 1.5 }}
                        className="text-lg uppercase mb-6 tracking-[0.4em]"
                    >
                        Spring Summer 2026
                    </motion.h2>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-5xl md:text-7xl font-light mb-10 tracking-[0.1em]"
                    >
                        PRECISION <br className="hidden md:block" /> IN MOTION
                    </motion.h1>
                    <Link to="/collection" className="ck-button-outline !border-white !text-white !hover:bg-white !hover:text-black">
                        Discover Collection
                    </Link>
                </div>
            </section>

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h4 className="luxury-text mb-4">Featured Selection</h4>
                        <h2 className="text-3xl font-light">The New Minimalist</h2>
                    </div>
                    <Link to="/collection" className="text-xs uppercase tracking-widest border-b border-black pb-1 mb-2 hover:opacity-50 transition-opacity">
                        View All Watches
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {featuredWatches.map(watch => (
                        <WatchCard key={watch.id} watch={watch} />
                    ))}
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="bg-bg-soft py-24">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div className="aspect-[3/4] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=1000"
                            alt="CK Aesthetic"
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>
                    <div>
                        <h4 className="luxury-text mb-6">Our Philosophy</h4>
                        <h2 className="text-4xl mb-8 leading-tight">Less is more. <br /> Essential is everything.</h2>
                        <p className="text-accent leading-relaxed text-sm mb-10 max-w-md">
                            Calvin Klein watches embody a minimalist perspective that is at once modern and timeless. We strip away the unnecessary to celebrate the pure architecture of time.
                        </p>
                        <Link to="/about" className="ck-button-outline">Brand Story</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
