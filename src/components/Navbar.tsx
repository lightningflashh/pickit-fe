import { Link } from "react-router-dom";
import SearchBar from "~/components/SearchBar";
import { Bell, Home, ShoppingCartIcon } from "lucide-react";
import ProfileButton from "~/components/ProfileButton";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <Link to="/" className="flex items-center gap-2">
        <img
          src="/logo.png"
          alt="PICK !T"
          className="w-6 h-6 md:w-9 md:h-9"
        />

        <p className="hidden md:block text-md font-medium tracking-wider">
          PICK!T
        </p>
      </Link>

      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />

        <Link to="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>

        <Bell className="w-4 h-4 text-gray-600" />

        <ShoppingCartIcon className="w-4 h-4 text-gray-600" />

        <ProfileButton />

        {/* <SignInButton /> */}
      </div>
    </nav>
  );
};

export default Navbar;