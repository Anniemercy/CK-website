const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 animate-fade-in">
            <h1 className="text-4xl font-light mb-16 text-center tracking-[0.2em]">Our Story</h1>

            <div className="aspect-video mb-20 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1522337360744-2051cecd2f42?auto=format&fit=crop&q=80&w=1500"
                    alt="CK Craft"
                    className="w-full h-full object-cover grayscale"
                />
            </div>

            <div className="space-y-12 text-center">
                <section>
                    <h2 className="luxury-text mb-6">The Aesthetic</h2>
                    <p className="text-accent leading-relaxed">
                        Founded on the principles of minimalism and modern luxury, Calvin Klein watches represent more than just timekeeping—they are a declaration of style. We believe in the power of simplicity, where every line, every dial, and every strap is purposeful.
                    </p>
                </section>

                <section>
                    <h2 className="luxury-text mb-6">Craftsmanship</h2>
                    <p className="text-accent leading-relaxed">
                        Each timepiece is engineered with Swiss precision and a commitment to quality. From high-grade stainless steel to premium Italian leathers, we select materials that age gracefully and stand the test of time.
                    </p>
                </section>

                <section className="pt-20 border-t border-border">
                    <p className="italic text-xl font-light">"Minimalism is about focusing on the essence of an object."</p>
                </section>
            </div>
        </div>
    );
};

export default About;
