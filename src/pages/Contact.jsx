const Contact = () => {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                <div>
                    <h1 className="text-4xl font-light mb-12">Connect with us</h1>
                    <p className="text-accent mb-12 leading-relaxed">
                        Have questions about our collection or your order? Our concierge team is here to assist you with the same level of precision we bring to our watches.
                    </p>

                    <div className="space-y-8">
                        <div>
                            <h4 className="luxury-text mb-2">Customer Service</h4>
                            <p className="text-sm">support@calvinklein-watches.com</p>
                            <p className="text-sm">1-800-CK-WATCH</p>
                        </div>
                        <div>
                            <h4 className="luxury-text mb-2">Headquarters</h4>
                            <p className="text-sm">205 West 39th Street</p>
                            <p className="text-sm">New York, NY 10018</p>
                        </div>
                    </div>
                </div>

                <form className="bg-bg-soft p-12 space-y-8">
                    <div className="space-y-6">
                        <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-black transition-colors" />
                        <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-black transition-colors" />
                        <textarea placeholder="How can we help?" rows="5" className="w-full bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-black transition-colors resize-none"></textarea>
                    </div>
                    <button type="submit" className="ck-button w-full">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
