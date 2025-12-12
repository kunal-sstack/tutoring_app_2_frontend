import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

                <div>
                    <h3 className="text-lg font-semibold mb-3">Ontario Learning Hub</h3>
                    <p className="text-gray-400">
                        High-quality tutoring for US & Canada curriculum in STEM.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3">Mathematics Courses</h3>
                    <ul className="space-y-1 text-gray-300">
                        <li>Grade 6–10 Math (Canada Curriculum)</li>
                        <li>Algebra & Geometry</li>
                        <li>Functions & Advanced Functions</li>
                        <li>Calculus & Vectors</li>
                        <li>SAT / ACT Math</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3">Science Courses</h3>
                    <ul className="space-y-1 text-gray-300">
                        <li>Physics</li>
                        <li>Chemistry</li>
                        <li>Biology</li>
                        <li>General Science (Grade 6–10)</li>
                        <li>AP & IB Preparation</li>
                    </ul>
                </div>

            </div>

            <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
                <p className="text-sm text-gray-400">
                    © {new Date().getFullYear()} Ontario Learning Hub. All rights reserved.
                </p>

                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a
                        href="https://www.facebook.com/profile.php?id=61583298942279"
                        target="_blank"
                        rel="noopener noreferrer"
                        // Changed hover:bg-blue-600 to hover:bg-red-600
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition"
                    >
                        <FontAwesomeIcon icon={faFacebookF} />
                    </a>

                    <a
                        href="https://www.instagram.com/ontariolearninghub/"
                        target="_blank"
                        rel="noopener noreferrer"
                        // Changed hover:bg-pink-600 to hover:bg-yellow-500
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-500 transition"
                    >
                        <FontAwesomeIcon icon={faInstagram} />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/ontario-learning-hub-551636398/"
                        target="_blank"
                        rel="noopener noreferrer"
                        // Changed hover:bg-blue-400 to hover:bg-red-600
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 transition"
                    >
                        <FontAwesomeIcon icon={faLinkedinIn} />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;