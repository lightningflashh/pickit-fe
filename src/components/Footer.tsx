import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8">
      
      <div className="flex flex-col gap-4 items-center md:items-start">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="PICK!T"
            className="w-9 h-9"
          />

          <p className="hidden md:block text-md font-medium tracking-wider text-white">
            PICK!T
          </p>
        </Link>

        <p className="text-sm text-gray-400">© 2026 PICKIT.</p>
        <p className="text-sm text-gray-400">All rights reserved.</p>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link to="/">Homepage</Link>
        <Link to="/">Contact</Link>
        <Link to="/">Terms of Service</Link>
        <Link to="/">Privacy Policy</Link>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Shop</p>
        <Link to="/">All Products</Link>
        <Link to="/">New Arrivals</Link>
        <Link to="/">Best Sellers</Link>
        <Link to="/">Sale</Link>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">About</p>
        <Link to="/">About</Link>
        <Link to="/">Contact</Link>
        <Link to="/">Blog</Link>
        <Link to="/">Affiliate Program</Link>
      </div>

    </div>
  );
};

export default Footer;