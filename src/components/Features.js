import React from 'react';

const Features = () => {
    const features = [
        {
            title: "Automated Tracking",
            description: "Real-time stat tracking and match results using our advanced API integrations.",
            icon: "⚡"
        },
        {
            title: "Instant Payouts",
            description: "Secure and fast prize distribution directly to your winning team's accounts.",
            icon: "💎"
        },
        {
            title: "Anti-Cheat System",
            description: "Fair play guaranteed with our robust anti-cheat monitoring and manual verification.",
            icon: "🛡️"
        }
    ];

    return (
        <section className="py-24 bg-dark-surface relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-neon-red/5 rounded-full blur-[100px]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                        WHY CHOOSE <span className="text-neon-red">PHANTOM</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        We provide the ultimate platform for esports competitors. Focus on your game, we handle the rest.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-deep-charcoal p-8 rounded-2xl border border-white/5 hover:border-neon-red/30 transition-all duration-300 hover:transform hover:-translate-y-2 group">
                            <div className="w-16 h-16 bg-black rounded-lg flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 box-glow">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
