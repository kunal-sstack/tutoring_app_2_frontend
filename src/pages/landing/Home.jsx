import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Components/common/Navbar";
import Footer from "../../Components/common/Footer";
import { faGraduationCap, faAward, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import bannerImg from "../../assets/images/home-banner.png";

function Home() {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 2);

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate.getTime() - now;

            if (distance <= 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((distance / 1000 / 60) % 60),
                seconds: Math.floor((distance / 1000) % 60),
            });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, []);

    const featureData = [
        {
            icon: faGraduationCap,
            title: "Expert Tutors",
            desc: "Experienced teachers for Canada & US curriculum.",
            color: "primary"
        },
        {
            icon: faStar,
            title: "1:1 Learning",
            desc: "Personalized teaching for quick progress.",
            color: "warning"
        },
        {
            icon: faAward,
            title: "Proven Results",
            desc: "Highest success rate in academics.",
            color: "accent"
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar page="home" />

            {/* Hero Section */}
            <section className="relative text-center px-6 h-screen flex items-center justify-center">
                <div className="absolute inset-0">
                    <img src={bannerImg} alt="Banner" className="w-full h-full object-cover blur-md opacity-80 brightness-50" />
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                <div className="relative z-10">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-snug">
                        Enhance Your Future With <br />
                        <span className="text-yellow-300">Ontario Learning Hub</span>
                    </h2>
                    <p className="text-gray-200 text-lg mt-3 max-w-2xl mx-auto">
                        Live tutoring for Mathematics & Science – Canada & US curriculum
                    </p>

                    <div className="mt-6">
                        <button
                            onClick={() => navigate("/courses")}
                            className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition"
                        >
                            Explore Courses
                        </button>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="px-6 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">Why Choose Us?</h1>
                <div className="grid md:grid-cols-3 gap-8 md:px-24">
                    {featureData.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition hover:-translate-y-1"
                        >
                            <FontAwesomeIcon icon={feature.icon} className="text-4xl text-yellow-400 mb-4" />
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 1:1 Live Session Section */}
            <section className="px-6 py-16 bg-gray-100 text-center">
                <h1 className="text-3xl font-bold mb-3">Book 1:1 Live Class</h1>
                <p className="text-gray-700 text-lg mb-6">
                    Personalized tutoring for Mathematics and Science
                </p>

                <a
                    href="mailto:sharmarishi3718@gmail.com?subject=Request for Live Class&body=Hi, I want to book a 1:1 live session."
                    className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition"
                >
                    BOOK 1:1 Session at ontariolearninghub@gmail.com
                </a>
            </section>

            {/* Registration Countdown Section */}
            <section className="px-6 py-24 flex flex-col items-center bg-yellow-100 text-center">
                <h1 className="text-3xl font-extrabold mb-6">
                    Free Access To 100 Online Courses
                </h1>
                <p className="mb-10 text-lg">Register now and unlock your learning journey.</p>

                <div className="flex gap-4 flex-wrap justify-center">
                    {[
                        { label: "Days", value: timeLeft.days },
                        { label: "Hours", value: timeLeft.hours },
                        { label: "Minutes", value: timeLeft.minutes },
                        { label: "Seconds", value: timeLeft.seconds },
                    ].map((item, index) => (
                        <div key={index} className="bg-white px-6 py-4 rounded-xl shadow-lg">
                            {/* Changed text-blue-700 to text-red-600 */}
                            <p className="text-3xl font-extrabold text-red-600">{item.value}</p>
                            <p className="font-semibold">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Home;