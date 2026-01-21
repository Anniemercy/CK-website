import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import watches from '../data/watches.json';
import { motion } from 'framer-motion';

const WatchDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const watch = watches.find(w => w.id === parseInt(id));

    if (!watch) return <div className="py-20 text-center">Watch not found.</div>;

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="aspect-[4/5] bg-bg-soft overflow-hidden"
                >
                    <img src={watch.image} alt={watch.name} className="w-full h-full object-cover" />
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col justify-center"
                >
                    <h4 className="luxury-text mb-4">{watch.category}</h4>
                    <h1 className="text-4xl font-light mb-6 tracking-wide">{watch.name}</h1>
                    <p className="text-2xl mb-10">${watch.price}</p>

                    <p className="text-accent leading-relaxed mb-12 max-w-md">
                        {watch.description}
                    </p>

                    <div className="mb-12 border-t border-border pt-8">
                        <h5 className="luxury-text text-[10px] mb-6">Specifications</h5>
                        <div className="grid grid-cols-2 gap-y-4 text-xs">
                            {Object.entries(watch.specifications).map(([key, val]) => (
                                <div key={key}>
                                    <p className="text-accent uppercase tracking-widest text-[9px] mb-1">{key}</p>
                                    <p>{val}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(watch)}
                        className="ck-button w-full lg:w-max mb-6"
                    >
                        Add to Bag
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

export default WatchDetails;
