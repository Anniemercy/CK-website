import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const WatchCard = ({ watch }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="group"
        >
            <Link to={`/watch/${watch.id}`}>
                <div className="relative overflow-hidden aspect-[4/5] bg-bg-soft mb-8">
                    <img
                        src={watch.image}
                        alt={watch.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="flex flex-col items-center">
                    <h3 className="text-sm tracking-widest text-[#1a1a1a] mb-2">{watch.name}</h3>
                    <p className="luxury-text mb-2">{watch.category}</p>
                    <p className="text-sm font-light text-[#000]">${watch.price}</p>
                </div>
            </Link>
        </motion.div>
    );
};

export default WatchCard;
