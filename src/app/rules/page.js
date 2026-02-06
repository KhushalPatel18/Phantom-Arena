'use client';

import React from 'react';

const Rules = () => {
    const ruleSets = [
        {
            title: "Phase 01: General Conduct",
            rules: [
                "Sportsmanship is non-negotiable. Toxic behavior, harassment, or hate speech results in immediate disqualification.",
                "Ensure your Game Name and UID match exactly with your Phantom Profile. Discrepancies lead to score nullification.",
                "Players must use their own accounts. Account sharing or 'smurfing' is prohibited in competitive matches."
            ]
        },
        {
            title: "Rule Set 02: Fair Play Protocol",
            rules: [
                "The use of any third-party scripts, macros, or modified game clients (hacks) is a permanent ban offense.",
                "Teaming with enemies in solo or duo modes is prohibited. Each team must operate independently.",
                "Lobby passwords are confidential. Sharing them with non-registered players triggers automatic ban."
            ]
        },
        {
            title: "Rule Set 03: Scoring & Evidence",
            rules: [
                "Positions and kills are calculated based on in-game stats. In case of disagreement, video proof is required.",
                "Team leaders must take a screenshot of the final score table for every match played.",
                "Points distribution: 1st: 12pts, 2nd: 9pts, 3rd: 8pts... kills: 1pt each."
            ]
        },
        {
            title: "Phase 04: Dispute Procedures",
            rules: [
                "Disputes must be raised within 15 minutes of match completion via the official support channel.",
                "Admin decisions are final once the leaderboard is certified.",
                "Frivolous or fake reporting will result in a point penalty for the reporting squad."
            ]
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-7xl font-black text-white mb-6 font-orbitron tracking-tighter uppercase">
                        TOURNAMENT <span className="text-neon-red">RULES</span>
                    </h1>
                    <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px]">Fair Play Guidelines</p>
                    <div className="h-1 w-24 bg-neon-red mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {ruleSets.map((section, idx) => (
                        <div key={idx} className="glass-panel p-8 rounded-3xl border border-white/5 bg-black/40 hover:border-white/10 transition-all flex flex-col group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="w-1.5 h-6 bg-neon-red rounded-full group-hover:scale-y-125 transition-transform"></span>
                                <h2 className="text-xl font-black text-white font-orbitron uppercase tracking-widest">{section.title}</h2>
                            </div>
                            <ul className="space-y-6 flex-grow">
                                {section.rules.map((rule, rIdx) => (
                                    <li key={rIdx} className="flex gap-4 items-start">
                                        <span className="text-[10px] font-black text-neon-red/40 font-mono mt-1">[0{rIdx + 1}]</span>
                                        <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                                            {rule}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-20 p-1 bg-gradient-to-r from-transparent via-neon-red/20 to-transparent rounded-full h-[1px]"></div>

                <div className="mt-12 text-center text-[10px] uppercase font-black tracking-[0.5em] text-gray-700 italic">
                    Failure to comply with these rules results in immediate disqualification.
                </div>
            </div>
        </div>
    );
};

export default Rules;
