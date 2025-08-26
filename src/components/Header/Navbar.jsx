import React from "react";
import Logo from "../../assets/img/logoOne.png";
import { Link, NavLink } from "react-router-dom"; // <-- add NavLink for active links

const Navbar = () => {
  return (
    <div>
      <div className="">
        <div className="container max-w-[90%] mx-auto">
          <nav className="flex items-center justify-between p-2">
            {/* Logo */}
            <div>
              <img src={Logo} alt="Logo" className="w-32" /> {/* Changed w-30 to w-32 */}
            </div>

            {/* Nav Links */}
            <ul className="flex items-center gap-10">
              <li className="border-t border-b px-2">
                <NavLink
                  to="/"
                  exact
                  className="hover:text-gray-500"
                  activeClassName="text-blue-500 font-bold" // Highlight active link
                >
                  MAIN
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/pageTwo"
                  className="hover:text-gray-500"
                  activeClassName="text-blue-500 font-bold" // Highlight active link
                >
                  GALLERY
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/pageThree"
                  className="hover:text-gray-500"
                  activeClassName="text-blue-500 font-bold" // Highlight active link
                >
                  PROJECTS
                </NavLink>
              </li>
              <li className="hover:text-gray-500">CERTIFICATIONS</li>
              <li className="hover:text-gray-500">CONTACTS</li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
