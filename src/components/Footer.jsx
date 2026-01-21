const Footer = () => {
    return (
        <footer className="bg-white border-t border-border mt-20 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <h3 className="text-lg mb-6">Calvin Klein</h3>
                    <p className="text-sm text-accent leading-relaxed">
                        Minimal. Modern. Luxury defined by precision and timeless design.
                    </p>
                </div>

                <div>
                    <h4 className="luxury-text mb-6">Shopping</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="text-accent hover:text-black transition-colors">Watch Guide</a></li>
                        <li><a href="#" className="text-accent hover:text-black transition-colors">Shipping & Returns</a></li>
                        <li><a href="#" className="text-accent hover:text-black transition-colors">Gift Cards</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="luxury-text mb-6">Service</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="text-accent hover:text-black transition-colors">Contact Us</a></li>
                        <li><a href="#" className="text-accent hover:text-black transition-colors">FAQ</a></li>
                        <li><a href="#" className="text-accent hover:text-black transition-colors">Warranty</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="luxury-text mb-6">Newsletter</h4>
                    <p className="text-xs text-accent mb-4 uppercase tracking-widest">Sign up for updates</p>
                    <div className="flex border-b border-black pb-1">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="bg-transparent text-sm w-full focus:outline-none"
                        />
                        <button className="text-[10px] uppercase tracking-widest font-bold">Join</button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-border flex flex-col md:row items-center justify-between text-[10px] uppercase tracking-widest text-accent">
                <p>&copy; 2026 Calvin Klein. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Use</a>
                    <a href="#">Accessibility</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
