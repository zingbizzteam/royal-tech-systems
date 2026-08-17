import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#f8fafc] pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Column 1: Logo & About */}
          <div className="flex flex-col space-y-6">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/logo.png"
                alt="Royal Tech Systems"
                width={180}
                height={60}
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#333333] leading-relaxed max-w-xs pr-4">
              Transforming Technology with Innovation in the logistics sector
              since 2003.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-xl font-bold text-[#333333] uppercase tracking-wider">
              QUICK LINKS
            </h4>
            <ul className="flex flex-col space-y-4 text-[15px] text-[#333333]">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  Careers
                </Link>
              </li>
              {/* <li>
                <Link
                  href="events"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  Events
                </Link>
              </li> */}
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="faq"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-xl font-bold text-[#333333] uppercase tracking-wider">
              CONTACT
            </h4>
            <div className="flex flex-col space-y-5 text-[15px] text-[#333333]">
              <p className="leading-relaxed pr-8">
                No: 5/41, Balaji Nagar, 5th Cross Street,
                <br />
                Ekkattuthangal, Chennai - 600 032,
                <br />
                Tamilnadu, India
              </p>
              <div className="flex flex-col space-y-3">
                <a
                  href="mailto:admin@royaltechsystems.co.in"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  admin@royaltechsystems.co.in
                </a>
                <a
                  href="mailto:sales@royaltechsystems.co.in"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  sales@royaltechsystems.co.in
                </a>
                <a
                  href="mailto:info@royaltechsystems.co.in"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  info@royaltechsystems.co.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Phones */}
          <div className="flex flex-col space-y-6 lg:pt-[3.25rem]">
            <div className="flex flex-col space-y-4 text-[15px] text-[#333333]">
              <p>
                Local:{" "}
                <a
                  href="tel:04442669886"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  044-4266 9886
                </a>
              </p>
              <p>
                Mobile:{" "}
                <a
                  href="tel:+919385413685"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  93854 13685
                </a>{" "}
                <span className="text-slate-300 mx-1">|</span>{" "}
                <a
                  href="tel:+919840241678"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  98402 41678
                </a>
              </p>
              <p>
                Sales:{" "}
                <a
                  href="tel:+918939217565"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  8939217565
                </a>{" "}
                <span className="text-slate-300 mx-1">|</span>{" "}
                <a
                  href="tel:+919840668986"
                  className="hover:text-[#006CB8] transition-colors"
                >
                  98406 68986
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-slate-200 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] text-[#333333] font-medium">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <p>Copyright © by EROYAL TECH SYSTEMS PRIVATE LIMITED</p>
            <span className="hidden md:inline text-slate-300">|</span>
            <p>
              energized by{" "}
              <a
                href="https://www.zingbizz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff0000] font-bold transition-colors"
              >
                ZINGBIZZ
              </a>
            </p>
          </div>

          <div className="flex items-center gap-10">
            <div className="flex space-x-6">
              <Link
                href="/privacy-policy"
                className="hover:text-slate-800 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-slate-800 transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>

            <div className="flex space-x-4 items-center">
              {/* Social Links */}
              <a
                href="https://www.facebook.com/RoyalTechSystems.RTS"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/royaltechsystems/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-600 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://x.com/royal_systems"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors"
                aria-label="X (Twitter)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/eroyaltechsystems/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-700 transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@eRoyalTechSystems"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-600 transition-colors"
                aria-label="YouTube"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
