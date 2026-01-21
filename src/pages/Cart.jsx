import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-32 text-center animate-fade-in">
                <h2 className="text-3xl font-light mb-10">Your bag is empty</h2>
                <Link to="/collection" className="ck-button">Back to Collection</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24 animate-fade-in">
            <h1 className="text-4xl font-light mb-20">Shopping Bag</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                <div className="lg:col-span-2 space-y-12">
                    {cart.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            className="flex gap-8 pb-12 border-b border-border items-center"
                        >
                            <div className="w-24 h-32 bg-bg-soft">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm uppercase tracking-widest">{item.name}</h3>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-[10px] uppercase text-accent hover:text-black transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <p className="text-xs text-accent mb-6">{item.category}</p>
                                <div className="flex justify-between items-end">
                                    <div className="flex items-center border border-border">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="px-3 py-1 text-sm"
                                        >-</button>
                                        <span className="px-3 py-1 text-xs">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="px-3 py-1 text-sm"
                                        >+</button>
                                    </div>
                                    <p className="text-sm text-black">${item.price * item.quantity}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-bg-soft p-10">
                        <h3 className="luxury-text mb-8">Summary</h3>
                        <div className="space-y-4 text-sm mb-10">
                            <div className="flex justify-between text-accent">
                                <span>Subtotal</span>
                                <span>${cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-accent">
                                <span>Estimated Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between pt-4 border-t border-border font-medium">
                                <span>Total</span>
                                <span>${cartTotal}</span>
                            </div>
                        </div>
                        <Link to="/checkout" className="ck-button w-full block text-center">
                            Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
