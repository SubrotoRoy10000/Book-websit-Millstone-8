import React, { useEffect, useRef } from 'react';

const About = () => {
    const featuresRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            },
            { threshold: 0.1 }
        );

        featuresRef.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const features = [
        {
            icon: '📚',
            title: 'বিশাল বই সংগ্রহ',
            desc: 'হাজারো বাংলা ও ইংরেজি বইয়ের তথ্য একসাথে পাবেন। বিভিন্ন ক্যাটাগরিতে আপনার পছন্দের বই খুঁজে নিন সহজেই।',
        },
        {
            icon: '🔖',
            title: 'বুকমার্ক সিস্টেম',
            desc: 'পছন্দের বই বুকমার্ক করে রাখুন। পরে যেকোনো সময় আপনার সংগ্রহ থেকে সহজেই খুঁজে পাবেন।',
        },
        {
            icon: '⭐',
            title: 'রেটিং ও রিভিউ',
            desc: 'প্রতিটি বইয়ের রেটিং ও রিভিউ দেখুন। অন্যদের মতামত জেনে সিদ্ধান্ত নিন কোন বইটি পড়বেন।',
        },
        {
            icon: '🎯',
            title: 'পার্সোনালাইজড অভিজ্ঞতা',
            desc: 'আপনার পড়ার ইতিহাস ও পছন্দ অনুযায়ী নতুন বইয়ের সাজেশন পাবেন। আপনার জন্য কাস্টমাইজড অভিজ্ঞতা।',
        },
    ];

    const stats = [
        { value: '10,000+', label: 'বই সংগ্রহ' },
        { value: '50,000+', label: 'পাঠক' },
        { value: '200+', label: 'ক্যাটাগরি' },
        { value: '4.9★', label: 'গড় রেটিং' },
    ];

    const team = [
        { name: 'রাহেলা আক্তার', role: 'প্রতিষ্ঠাতা & CEO', emoji: '👩‍💼' },
        { name: 'করিম হোসেন', role: 'প্রধান ডেভেলপার', emoji: '👨‍💻' },
        { name: 'সুমাইয়া ইসলাম', role: 'কনটেন্ট হেড', emoji: '👩‍🎨' },
    ];

    return (
        <div style={{ fontFamily: "'Georgia', serif", background: '#faf8f3', minHeight: '100vh', color: '#2c2416' }}>

            {/* Hero Section */}
            <div style={{
                background: 'linear-gradient(135deg, #2c2416 0%, #5c3d11 50%, #8b5e1a 100%)',
                padding: '80px 20px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,200,100,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,150,50,0.1) 0%, transparent 40%)',
                }} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <p style={{ color: '#f0c060', letterSpacing: '4px', fontSize: '12px', textTransform: 'uppercase', marginBottom: '16px' }}>
                        আমাদের সম্পর্কে
                    </p>
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                        color: '#fff',
                        fontWeight: '700',
                        lineHeight: 1.1,
                        marginBottom: '24px',
                    }}>
                        BookVibe — <br />
                        <span style={{ color: '#f0c060' }}>বইয়ের জগতে</span> স্বাগতম
                    </h1>
                    <p style={{ color: '#d4b896', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.8 }}>
                        আমরা বিশ্বাস করি প্রতিটি বই একটি নতুন পৃথিবীর দরজা। BookVibe আপনাকে সেই পৃথিবীগুলো আবিষ্কার করতে সাহায্য করে।
                    </p>
                </div>
            </div>

            {/* Stats Section */}
            <div style={{ background: '#f0c060', padding: '40px 20px' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', textAlign: 'center' }}>
                    {stats.map((stat, i) => (
                        <div key={i}>
                            <p style={{ fontSize: '2rem', fontWeight: '800', color: '#2c2416', margin: 0 }}>{stat.value}</p>
                            <p style={{ color: '#5c3d11', margin: '4px 0 0', fontWeight: '600' }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mission Section */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <div>
                        <p style={{ color: '#8b5e1a', letterSpacing: '3px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '12px' }}>আমাদের লক্ষ্য</p>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '700', lineHeight: 1.3, marginBottom: '20px' }}>
                            পড়ার আনন্দকে সবার কাছে পৌঁছে দেওয়া
                        </h2>
                        <p style={{ color: '#6b5a3e', lineHeight: 1.9, marginBottom: '16px' }}>
                            BookVibe ২০২৩ সালে প্রতিষ্ঠিত হয়েছিল একটি সহজ স্বপ্ন নিয়ে — বাংলাদেশের প্রতিটি পাঠকের হাতে তাদের পছন্দের বই তুলে দেওয়া।
                        </p>
                        <p style={{ color: '#6b5a3e', lineHeight: 1.9 }}>
                            আমাদের প্ল্যাটফর্ম ব্যবহার করে আপনি সহজেই বই খুঁজে পাবেন, রিভিউ পড়বেন এবং আপনার নিজস্ব পড়ার তালিকা তৈরি করতে পারবেন।
                        </p>
                    </div>
                    <div style={{
                        background: 'linear-gradient(135deg, #2c2416, #5c3d11)',
                        borderRadius: '20px',
                        padding: '40px',
                        textAlign: 'center',
                        color: '#fff',
                    }}>
                        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📖</div>
                        <blockquote style={{ fontSize: '1.2rem', fontStyle: 'italic', lineHeight: 1.7, color: '#f0d8a8', margin: 0 }}>
                            "একটি বই হলো সেই স্বপ্ন যা আমরা আমাদের হাতে ধরি।"
                        </blockquote>
                        <p style={{ color: '#f0c060', marginTop: '16px', fontSize: '0.9rem' }}>— Neil Gaiman</p>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div style={{ background: '#f5f0e8', padding: '80px 20px' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <p style={{ color: '#8b5e1a', letterSpacing: '3px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '12px' }}>আমাদের সেবা</p>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '700' }}>কেন BookVibe বেছে নেবেন?</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                        {features.map((f, i) => (
                            <div
                                key={i}
                                ref={(el) => (featuresRef.current[i] = el)}
                                style={{
                                    background: '#fff',
                                    borderRadius: '16px',
                                    padding: '32px 28px',
                                    boxShadow: '0 4px 20px rgba(44,36,22,0.08)',
                                    opacity: 0,
                                    transform: 'translateY(30px)',
                                    transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`,
                                    borderTop: '4px solid #f0c060',
                                }}
                            >
                                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{f.icon}</div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', color: '#2c2416' }}>{f.title}</h3>
                                <p style={{ color: '#6b5a3e', lineHeight: 1.8, margin: 0, fontSize: '0.95rem' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 20px', textAlign: 'center' }}>
                <p style={{ color: '#8b5e1a', letterSpacing: '3px', fontSize: '11px', textTransform: 'uppercase', marginBottom: '12px' }}>আমাদের দল</p>
                <h2 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '50px' }}>যারা BookVibe বানিয়েছে</h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
                    {team.map((member, i) => (
                        <div key={i} style={{
                            background: '#fff',
                            borderRadius: '20px',
                            padding: '36px 32px',
                            boxShadow: '0 4px 20px rgba(44,36,22,0.08)',
                            minWidth: '200px',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                            cursor: 'default',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(44,36,22,0.15)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(44,36,22,0.08)'; }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{member.emoji}</div>
                            <p style={{ fontWeight: '700', fontSize: '1rem', margin: '0 0 6px', color: '#2c2416' }}>{member.name}</p>
                            <p style={{ color: '#8b5e1a', fontSize: '0.85rem', margin: 0 }}>{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div style={{
                background: 'linear-gradient(135deg, #2c2416, #5c3d11)',
                padding: '80px 20px',
                textAlign: 'center',
            }}>
                <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: '700', marginBottom: '16px' }}>
                    আজই শুরু করুন আপনার পড়ার যাত্রা
                </h2>
                <p style={{ color: '#d4b896', marginBottom: '32px', fontSize: '1.05rem' }}>
                    হাজারো বই আপনার জন্য অপেক্ষা করছে
                </p>
                <a href="/" style={{
                    background: '#f0c060',
                    color: '#2c2416',
                    padding: '14px 36px',
                    borderRadius: '50px',
                    fontWeight: '700',
                    textDecoration: 'none',
                    fontSize: '1rem',
                    display: 'inline-block',
                    transition: 'background 0.2s',
                }}>
                    বই দেখুন →
                </a>
            </div>
        </div>
    );
};

export default About;