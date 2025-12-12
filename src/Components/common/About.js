import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Components/common/Navbar";
import Footer from "../../Components/common/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGraduationCap,
    faStar,
    faAward,
    faBook,
    faFlask,
} from "@fortawesome/free-solid-svg-icons";

// This is the helper component from your Home.js
function FeatureCard({ icon, title, desc }) {
    return (
        <div className="p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition hover:-translate-y-1">
            <FontAwesomeIcon
                icon={icon}
                className="text-4xl text-yellow-400 mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600">{desc}</p>
        </div>
    );
}

function About() {
    const navigate = useNavigate();

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar page="about" />

            {/* Hero Section */}
            <section className="bg-white py-20 px-6 text-center shadow-sm">
                <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 mb-4">
                    About Ontario Learning Hub
                </h1>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                    Your dedicated partner in mastering Mathematics and Science for the US
                    & Canada curriculum.
                </p>
            </section>

            {/* Our Story & Values */}
            <section className="py-24 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Our Approach to Learning
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12">
                        We founded Ontario Learning Hub to bridge the gap between classroom
                        learning and true mastery. We specialize in high-quality, live
                        tutoring for Mathematics and Science, focusing on the US & Canada
                        curriculum. Our goal is to enhance your future by building a strong
                        academic foundation, one personalized session at a time.
                    </p>

                    {/* Re-using the feature cards from Home.js */}
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={faGraduationCap}
                            title="Expert Tutors"
                            desc="Our educators are experienced professionals specializing in the US & Canada curriculum."
                        />
                        <FeatureCard
                            icon={faStar}
                            title="1:1 Personalized Learning"
                            desc="Every session is tailored to your unique learning style, pace, and goals for quick progress."
                        />
                        <FeatureCard
                            icon={faAward}
                            title="Proven Results"
                            desc="We pride ourselves on our high success rate, helping students improve grades and confidence."
                        />
                    </div>
                </div>
            </section>

            {/* What We Teach */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Our Areas of Expertise
                    </h2>
                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Mathematics */}
                        <div>
                            <div className="flex items-center mb-4">
                                <FontAwesomeIcon
                                    icon={faBook}
                                    className="text-3xl text-red-600 mr-4"
                                />
                                <h3 className="text-2xl font-semibold">Mathematics Courses</h3>
                            </div>
                            <ul className="space-y-2 text-gray-600 list-disc list-inside">
                                <li>Grade 6–10 Math (Canada Curriculum)</li>
                                <li>Algebra & Geometry</li>
                                <li>Functions & Advanced Functions</li>
                                <li>Calculus & Vectors</li>
                                <li>SAT / ACT Math</li>
                            </ul>
                        </div>

                        {/* Science */}
                        <div>
                            <div className="flex items-center mb-4">
                                <FontAwesomeIcon
                                    icon={faFlask}
                                    className="text-3xl text-red-600 mr-4"
                                />
                                <h3 className="text-2xl font-semibold">Science Courses</h3>
                            </div>
                            <ul className="space-y-2 text-gray-600 list-disc list-inside">
                                <li>Physics</li>
                                <li>Chemistry</li>
                                <li>Biology</li>
                                <li>General Science (Grade 6–10)</li>
                                <li>AP & IB Preparation</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 px-6 bg-yellow-100 text-center">
                <h2 className="text-3xl font-extrabold mb-4">
                    Ready to Enhance Your Future?
                </h2>
                <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">
                    Join hundreds of successful students. Explore our courses or book a
                    personalized 1:1 session today to start your journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate("/courses")}
                        className="px-8 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition shadow-lg"
                    >
                        Explore Courses
                    </button>
                    <a
                        href="mailto:sharmarishi3718@gmail.com?subject=Request for Live Class"
                        className="px-8 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-100 transition shadow-lg"
                    >
                        Book a 1:1 Session
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default About;