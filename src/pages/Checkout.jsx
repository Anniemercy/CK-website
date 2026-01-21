import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isOrdered, setIsOrdered] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsOrdered(true);
        setTimeout(() => {
            clearCart();
            navigate('/');
        }, 3000);
    };

    if (isOrdered) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-40 text-center animate-fade-in">
                <h2 className="text-4xl font-light mb-8">Thank you for your order.</h2>
                <p className="text-accent uppercase tracking-[0.2em] text-sm">A confirmation email has been sent.</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-6 py-20 animate-fade-in">
            <h1 className="text-3xl font-light mb-16 text-center italic">Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-12">
                <section>
                    <h3 className="luxury-text mb-8">Shipping Address</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input required type="text" placeholder="First Name" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        <input required type="text" placeholder="Last Name" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        <input required type="text" placeholder="Address" className="md:col-span-2 border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        <input required type="text" placeholder="City" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        <input required type="text" placeholder="Zip Code" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                    </div>
                </section>

                <section>
                    <h3 className="luxury-text mb-8">Payment</h3>
                    <div className="space-y-6">
                        <input required type="text" placeholder="Card Number" className="w-full border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        <div className="grid grid-cols-2 gap-6">
                            <input required type="text" placeholder="MM/YY" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                            <input required type="text" placeholder="CVV" className="border-b border-border py-2 text-sm focus:outline-none focus:border-black transition-colors" />
                        </div>
                    </div>
                </section>

                <div className="pt-12 border-t border-border flex flex-col items-center">
                    <p className="text-lg font-light mb-8">Total: ${cartTotal}</p>
                    <button type="submit" className="ck-button w-full md:w-80">Place Order</button>
                </div>
            </form>
        </div>
    );
};

export default Checkout;
