'use client';

import React, { useState } from 'react';

const FAQ = () => {
    const questions = [
        {
            a: "Go to the 'Tournaments' page, find an open tournament, and click 'Register'. You'll need to have your team profile set up first in your Profile."
        },
        {
            q: "Is there an entry fee?",
            a: "Entry fees vary by tournament. Most of our introductory tournaments are free (sponsored), while high-stakes bracket events may require a small entry fee."
        },
        {
            q: "When do the matches start?",
            a: "Specific start times are listed on each tournament info. Ensure your team is in the custom lobby at least 15 minutes prior to the scheduled launch."
        },
        {
            q: "How are points calculated?",
            a: "We use a standardized scoring system: Position points plus Elimination points. Detailed point distribution is shared in the rules section of each tournament."
        },
        {
            q: "What if someone is cheating?",
            a: "We have zero tolerance for exploits. Report suspicious behavior with video evidence to our moderators. Verified cheaters receive a permanent hardware-ID ban."
        },
        {
            q: "Can I join multiple tournaments?",
            a: "Affirmative. You can register for any number of tournaments as long as their timings do not overlap. Efficiency is key."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 font-orbitron tracking-tighter uppercase italic">
                        FAQ <span className="text-neon-red">CENTER</span>
                    </h1>
                    <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px]">Frequently Asked Questions</p>
                    <div className="h-1 w-24 bg-neon-red mx-auto mt-6"></div>
                </div>

                <div className="space-y-4">
                    {questions.map((item, idx) => (
                        <div key={idx} className="glass-panel rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-neon-red/30 bg-black/40">
                            <button
                                onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                                className="w-full px-8 py-6 text-left flex justify-between items-center group"
                            >
                                <span className={`text-lg font-bold transition-colors font-orbitron uppercase tracking-widest ${activeIndex === idx ? 'text-neon-red' : 'text-gray-300 group-hover:text-white'}`}>
                                    {item.q}
                                </span>
                                <span className={`text-2xl transition-transform duration-300 font-black ${activeIndex === idx ? 'text-neon-red rotate-45' : 'text-gray-600'}`}>
                                    +
                                </span>
                            </button>
                            <div className={`px-8 transition-all duration-500 ease-in-out overflow-hidden ${activeIndex === idx ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                                <p className="text-gray-400 text-lg font-light leading-relaxed border-t border-white/5 pt-6">
                                    {item.a}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center bg-neon-red/5 p-10 rounded-3xl border border-neon-red/10 animate-pulse">
                    <p className="text-gray-400 text-sm mb-4">Still have unanswered questions in your info?</p>
                    <p className="text-white font-black font-orbitron uppercase tracking-widest">Contact our support team via Discord.</p>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
