import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faChalkboardUser } from "@fortawesome/free-solid-svg-icons";
import { authService } from "../../api/auth.service";

function Navbar(props) {
    const value = props.page;
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(authService.isUserAuthenticated());
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogOut = async () => {
        await authService.logout();
        navigate("/login");
    };

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <div>
            <nav className="bg-white w-full flex flex-row justify-between items-center px-[4vw] shadow-lg z-[999]">
                {/* LOGO + NAME */}
                <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
                    <img src={logo} alt="Ontario Learning Hub" className="w-[55px] h-[55px] rounded-full" />
                    {/* Changed text-blue-700 to text-red-600 */}
                    <h1 className="ml-3 text-2xl font-bold text-red-600">Ontario Learning Hub</h1>
                </div>

                {/* MENU */}
                <ul className={`flex justify-end items-center ${isMobileMenuOpen ? "active" : ""}`}>
                    {value === "home" ? (
                        // Changed bg-blue-700 to bg-red-600
                        <li className="ml-5 bg-red-600 rounded px-3 py-1">
                            <Link to="/" className="text-white font-bold">Home</Link>
                        </li>
                    ) : (
                        <li className="ml-5">
                            {/* Changed text-blue-700 to text-red-600 */}
                            <Link to="/" className="text-red-600 font-bold hover:text-yellow-500">Home</Link>
                        </li>
                    )}

                    {/* ABOUT (NEW) */}
                    {value === "about" ? (
                        <li className="ml-5 bg-red-600 rounded px-3 py-1">
                            <Link to="/about" className="text-white font-bold">About</Link>
                        </li>
                    ) : (
                        <li className="ml-5">
                            <Link to="/about" className="text-red-600 font-bold hover:text-yellow-500">
                                About
                            </Link>
                        </li>
                    )}

                    {/* COURSES */}
                    {value === "courses" ? (
                        // Changed bg-blue-700 to bg-red-600
                        <li className="ml-5 bg-red-600 rounded px-3 py-1">
                            <Link to="/courses" className="text-white font-bold">Courses</Link>
                        </li>
                    ) : (
                        <li className="ml-5">
                            {/* Changed text-blue-700 to text-red-600 */}
                            <Link to="/courses" className="text-red-600 font-bold hover:text-yellow-500">
                                Courses
                            </Link>
                        </li>
                    )}

                    {/* PROFILE */}
                    {isAuthenticated && (
                        value === "profile" ? (
                            // Changed bg-blue-700 to bg-red-600
                            <li className="ml-5 bg-red-600 rounded px-3 py-1">
                                <Link to="/profile" className="text-white font-bold">
                                    Profile <FontAwesomeIcon icon={faUser} className="ml-1" />
                                </Link>
                            </li>
                        ) : (
                            <li className="ml-5">
                                {/* Changed text-blue-700 to text-red-600 */}
                                <Link to="/profile" className="text-red-600 font-bold hover:text-yellow-500">
                                    Profile <FontAwesomeIcon icon={faUser} className="ml-1" />
                                </Link>
                            </li>
                        )
                    )}

                    {/* LEARNINGS */}
                    {isAuthenticated && (
                        value === "learnings" ? (
                            // Changed bg-blue-700 to bg-red-600
                            <li className="ml-5 bg-red-600 rounded px-3 py-1">
                                <Link to="/learnings" className="text-white font-bold">
                                    Learnings <FontAwesomeIcon icon={faChalkboardUser} className="ml-1" />
                                </Link>
                            </li>
                        ) : (
                            <li className="ml-5">
                                {/* Changed text-blue-700 to text-red-600 */}
                                <Link to="/learnings" className="text-red-600 font-bold hover:text-yellow-500">
                                    Learnings <FontAwesomeIcon icon={faChalkboardUser} className="ml-1" />
                                </Link>
                            </li>
                        )
                    )}

                    {/* LOGIN / LOGOUT */}
                    {isAuthenticated ? (
                        <li className="ml-5">
                            {/* Changed bg-blue-700 to bg-red-600 and hover:bg-blue-900 to hover:bg-red-800 */}
                            <button
                                onClick={handleLogOut}
                                className="w-[120px] h-[35px] bg-red-600 text-white font-medium rounded-lg hover:bg-red-800"
                            >
                                Sign Out
                            </button>
                        </li>
                    ) : (
                        <li className="ml-5">
                            {/* Changed bg-blue-700 to bg-red-600 and hover:bg-blue-900 to hover:bg-red-800 */}
                            <button
                                onClick={() => navigate("/login")}
                                className="w-[120px] h-[35px] bg-red-600 text-white font-medium rounded-lg hover:bg-red-800"
                            >
                                Login/SignUp
                            </button>
                        </li>
                    )}
                </ul>
            </nav>
        </div>
    );
}

export default Navbar;