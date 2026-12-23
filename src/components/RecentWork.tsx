import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Sparkles } from 'lucide-react';

type Work = {
    tag: string;
    title: string;
    desc: string;
    link: string;
    cta: string;
    videoId?: string;
    big?: string;
    small?: string;
};

const RecentWork = () => {
    const [playing, setPlaying] = useState<string | null>(null);

    const works: Work[] = [
        {
            tag: "UI Design",
            title: "Vintage Camera Landing Page Design",
            desc: "Innovative interface concept — a vintage camera landing page UI, walked through on video.",
            link: "https://youtu.be/fyx-1jcJRBo",
            cta: "Watch on YouTube",
            videoId: "fyx-1jcJRBo"
        },
        {
            tag: "AI UGC Ad",
            title: "Skincare AI UGC Video",
            desc: "Talking-model UGC ad made from product photos — ready for Facebook and YouTube ads.",
            link: "https://youtube.com/shorts/NLbV4xiESco",
            cta: "Watch on YouTube",
            videoId: "NLbV4xiESco"
        },
        {
            tag: "Product Video",
            title: "Fashion Product Image-to-Video",
            desc: "A still product photo turned into a scroll-stopping fashion reel for social media ads.",
            link: "https://youtube.com/shorts/SZ-u-AFIlhE",
            cta: "Watch on YouTube",
            videoId: "SZ-u-AFIlhE"
        },
        {
            tag: "Product Video",
            title: "Fast Food Product Video Ad",
            desc: "Menu photos converted into a mouth-watering short video ad for Facebook and YouTube.",
            link: "https://youtube.com/shorts/HxKE3gmJamk",
            cta: "Watch on YouTube",
            videoId: "HxKE3gmJamk"
        },
        {
            tag: "AI UGC Ad",
            title: "Noora Face Wash AI UGC Video",
            desc: "UGC-style face wash ad for Noora by Zafira, made from product photos — no shoot, no shipping products out.",
            link: "https://youtube.com/shorts/rXTL2LUDnh8",
            cta: "Watch on YouTube",
            videoId: "rXTL2LUDnh8"
        },
        {
            tag: "Client Website",
            title: "Al-Razi Medical Hospital Website",
            desc: "Full Bangla/English hospital website with departments, doctors and appointment booking.",
            link: "https://alrazihospital.netlify.app/",
            cta: "Visit live site",
            big: "Al-Razi Medical",
            small: "Hospital & Diagnostic, Bogura"
        },
        {
            tag: "E-commerce Website",
            title: "Tohana's Stitch Online Store",
            desc: "Dress-only modest fashion store with product filters, video previews and WhatsApp ordering.",
            link: "https://tohanasworld.netlify.app/",
            cta: "Visit live site",
            big: "Tohana's Stitch",
            small: "Modest Fashion Store"
        }
    ];

    const renderCard = (work: Work, key: string) => (
        <div
            key={key}
            className="group/card w-[320px] sm:w-[380px] shrink-0 mx-3 bg-surface border border-white/10 rounded-2xl overflow-hidden hover:border-primary/60 transition-colors duration-300 text-left"
        >
            {work.videoId ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    {playing === key ? (
                        <iframe
                            src={`https://www.youtube.com/embed/${work.videoId}?autoplay=1&rel=0`}
                            title={work.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setPlaying(key)}
                            className="relative block w-full h-full cursor-pointer"
                            aria-label={`Play ${work.title}`}
                        >
                            <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-950 to-purple-950 px-6 text-center">
                                <span className="text-xl font-extrabold">{work.title}</span>
                                <span className="text-sm text-gray-400">{work.tag}</span>
                            </span>
                            <img
                                src={`https://i.ytimg.com/vi/${work.videoId}/hqdefault.jpg`}
                                alt={work.title}
                                className="relative w-full h-full object-cover"
                                loading="lazy"
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) e.currentTarget.style.display = 'none'; }}
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover/card:bg-black/10 transition-colors">
                                <span className="w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white">
                                    <Play className="w-6 h-6 ml-1" fill="currentColor" />
                                </span>
                            </span>
                        </button>
                    )}
                </div>
            ) : (
                <div className="aspect-[16/10] flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-950 to-purple-950">
                    <div className="text-2xl font-extrabold">{work.big}</div>
                    <div className="text-sm text-gray-400">{work.small}</div>
                </div>
            )}
            <div className="p-5">
                <span className="inline-block text-[11px] font-semibold tracking-wider uppercase text-accent border border-accent/40 rounded-full px-2.5 py-1 mb-3">
                    {work.tag}
                </span>
                <h3 className="text-lg font-bold mb-2">{work.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{work.desc}</p>
                <a
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-secondary transition-colors"
                >
                    {work.cta} <ArrowUpRight className="w-4 h-4" />
                </a>
            </div>
        </div>
    );

    return (
        <section id="recent-work" className="py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-primary/10 text-primary">
                        <Sparkles className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Recent Work</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Product videos, AI UGC ads and recent client work — press play to watch right here.
                    </p>
                </motion.div>
            </div>

            <div className="relative flex overflow-hidden group [mask-image:_linear-gradient(to_right,transparent_0,_black_96px,_black_calc(100%-96px),transparent_100%)]">
                <div
                    className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-stretch"
                    style={{ animationDuration: '55s' }}
                >
                    {works.map((work, i) => renderCard(work, `a-${i}`))}
                </div>
                <div
                    aria-hidden="true"
                    className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-stretch"
                    style={{ animationDuration: '55s' }}
                >
                    {works.map((work, i) => renderCard(work, `b-${i}`))}
                </div>
            </div>
        </section>
    );
};

export default RecentWork;
