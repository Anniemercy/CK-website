import { useState } from 'react';
import watches from '../data/watches.json';
import WatchCard from '../components/WatchCard';
import { motion, AnimatePresence } from 'framer-motion';

const Collection = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', 'Metal', 'Leather', 'Chronograph'];

    const filteredWatches = filter === 'All'
        ? watches
        : watches.filter(w => w.category === filter);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <header className="mb-20 text-center">
                <h4 className="luxury-text mb-4">Watch Catalog</h4>
                <h1 className="text-4xl mb-12">The Collection</h1>

                <div className="flex justify-center flex-wrap gap-8 text-[10px] uppercase tracking-[0.2em]">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`transition-all pb-1 ${filter === cat ? 'border-b border-black text-black' : 'text-accent hover:text-black'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredWatches.map(watch => (
                        <WatchCard key={watch.id} watch={watch} />
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Collection;
