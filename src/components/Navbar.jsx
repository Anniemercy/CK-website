import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { cartCount } = useCart();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-border">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex gap-8 items-center">
                    <Link to="/collection" className="luxury-text hover:text-black transition-colors hidden md:block">
                        Collection
                    </Link>
                    <Link to="/about" className="luxury-text hover:text-black transition-colors hidden md:block">
                        About
                    </Link>
                </div>

                <Link to="/" className="text-2xl font-light tracking-[0.3em] uppercase">
                    Calvin Klein
                </Link>

                <div className="flex gap-6 items-center">
                    <Link to="/contact" className="luxury-text hover:text-black transition-colors hidden md:block">
                        Contact
                    </Link>
                    <Link to="/cart" className="relative group p-2">
                        <span className="luxury-text group-hover:text-black transition-colors">Bag</span>
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center"
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
