import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { RevealText } from './RevealText';

interface Project {
    title: string;
    description: string;
    tags: string[];
    repoUrl: string;
    secondaryLink?: {
        label: string;
        url: string;
    };
}

export const Projects = () => {
    const projects: Project[] = [
        {
            title: "Sideglance",
            description: "Minimal Jetpack Compose Android app for partners to share presence, expiring activity statuses, and on-device Haversine relative distance in real time. Includes Credential Manager Google Sign-In, CameraX/ZXing QR pairing, Jetpack Glance widgets, WorkManager notifications, and location opt-out privacy.",
            tags: ["Kotlin", "Jetpack Compose", "Firebase", "Glance", "WorkManager"],
            repoUrl: "https://github.com/anuraj07/Sideglance",
            secondaryLink: {
                label: "Release v1.5",
                url: "https://github.com/anuraj07/Sideglance/releases/tag/v1.5"
            }
        },
        {
            title: "FreezerToFeast",
            description: "Serverless Android meal-tracking and recipe-suggestion app built with MVVM, Google Auth, and Cloud Firestore real-time sync. Tracks daily meals across four slots and queries client-side Generative AI (gemini-2.5-flash via Firebase Vertex AI SDK) to generate structured JSON recipes from pantry staples.",
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Firestore", "Vertex AI"],
            repoUrl: "https://github.com/anuraj07/FreezerToFeast"
        },
        {
            title: "notify",
            description: "Offline-first Android note-taking app using Jetpack Compose, Material 3, and MVVM clean architecture with manual DI. Features Room SQLite storage, real-time search, list and staggered grid layouts, a Markdown formatting toolbar, category tags, and SAF JSON backup/restore.",
            tags: ["Kotlin", "Jetpack Compose", "Room", "Material 3", "MVVM"],
            repoUrl: "https://github.com/anuraj07/notify"
        },
        {
            title: "JsonToonConverter",
            description: "Privacy-focused browser tool that converts JSON locally (no server uploads) into the LLM-optimized TOON format to cut token usage by 30–60% while keeping data readable. Includes real-time token savings stats, clipboard copy, and Dark/Light mode.",
            tags: ["React", "TypeScript", "Vite", "Material UI"],
            repoUrl: "https://github.com/anuraj07/JsonToonConverter",
            secondaryLink: {
                label: "Live Demo",
                url: "https://anuraj07.github.io/JsonToonConverter/"
            }
        },
        {
            title: "Send WhatsApp Message",
            description: "Lightweight Android utility that lets users type or paste a phone number and start a WhatsApp conversation directly without saving the number to contacts. Includes dark mode and no login requirement.",
            tags: ["Java", "Android", "MIT License"],
            repoUrl: "https://github.com/anuraj07/send_whatsapp_msg"
        }
    ];

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollPosition = container.scrollLeft;
            const cardWidth = container.firstElementChild ? (container.firstElementChild as HTMLElement).offsetWidth : 0;
            const gap = 32; // 2rem gap
            const totalItemWidth = cardWidth + gap;

            // Calculate active index based on scroll center
            const index = Math.round(scrollPosition / totalItemWidth);
            setActiveIndex(Math.min(Math.max(index, 0), projects.length - 1));
        }
    };

    const scrollToProject = (index: number) => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const cardWidth = container.firstElementChild ? (container.firstElementChild as HTMLElement).offsetWidth : 0;
            const gap = 32;
            const targetPosition = index * (cardWidth + gap);

            container.scrollTo({
                left: targetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="projects" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '6rem',
            paddingBottom: '6rem'
        }}>
            <RevealText>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '4rem' }}>
                    <h2 className="text-h1" style={{ fontSize: '3.5rem', margin: 0 }}>My projects</h2>
                    <span style={{ fontSize: '3.5rem', color: 'var(--accent-color)', lineHeight: 1 }}>.</span>
                </div>
            </RevealText>

            {/* Carousel Container */}
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                style={{
                    display: 'flex',
                    gap: '2rem',
                    overflowX: 'auto',
                    scrollSnapType: 'x mandatory',
                    paddingBottom: '3rem',
                    paddingLeft: '1rem',
                    paddingRight: '1rem',
                    scrollbarWidth: 'none', // Firefox
                    msOverflowStyle: 'none', // IE/Edge
                    cursor: 'grab'
                }}
                className="projects-carousel"
            >
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        style={{
                            minWidth: 'min(360px, 85vw)',
                            maxWidth: '400px',
                            flex: '0 0 auto',
                            scrollSnapAlign: 'center',
                            backgroundColor: 'var(--card-bg)',
                            borderRadius: '24px',
                            padding: '2.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            border: '1px solid var(--border-color)',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                            minHeight: '460px'
                        }}
                    >
                        <div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.25rem', color: 'var(--text-main)' }}>
                                {project.title}
                            </h3>
                            <p className="text-body" style={{ fontSize: '0.98rem', lineHeight: '1.65', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                                {project.description}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {project.tags.map((tag) => (
                                    <span key={tag} className="project-tag">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.45rem',
                                    color: 'var(--accent-color)',
                                    fontWeight: 500,
                                    fontSize: '0.95rem',
                                    textDecoration: 'none'
                                }}
                            >
                                <Github size={16} /> View Code <ArrowRight size={16} />
                            </a>

                            {project.secondaryLink && (
                                <a
                                    href={project.secondaryLink.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem',
                                        color: 'var(--text-main)',
                                        fontWeight: 500,
                                        fontSize: '0.9rem',
                                        textDecoration: 'underline',
                                        textUnderlineOffset: '4px'
                                    }}
                                >
                                    {project.secondaryLink.label} <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Pagination Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginTop: '1rem' }}>
                {projects.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollToProject(index)}
                        style={{
                            width: activeIndex === index ? '24px' : '8px',
                            height: '8px',
                            borderRadius: activeIndex === index ? '4px' : '50%',
                            backgroundColor: activeIndex === index ? 'var(--text-main)' : 'var(--text-secondary)',
                            opacity: activeIndex === index ? 0.8 : 0.5,
                            transition: 'all 0.3s ease',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer'
                        }}
                        aria-label={`Go to project ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
};
