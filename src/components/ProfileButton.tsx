import { useEffect, useState } from "react";
import { UserRound, LogOut, ShoppingBag, User} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { selectCurrentUser, logoutUserAPI } from "~/redux/user/userSlice";
import type { AppDispatch } from "~/redux/store";
import { fetchCart } from "~/redux/cart/cartSlice";

const ProfileButton = () => {
  const currentUser = useSelector(selectCurrentUser);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [open, setOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const hasUserId = Boolean(currentUser?.user_id);

  useEffect(() => {
  if (currentUser?.user_id) {
    dispatch(fetchCart());
  }
  }, [currentUser?.user_id, dispatch]);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await dispatch(logoutUserAPI(true));
      setOpen(false);
      navigate("/auth");
    } catch (error) {
      console.error("Logout failed:", error);
      setIsLoggingOut(false);
    }
  };

  if (!hasUserId) {
    return (
      <Link
        to="/auth"
        className="inline-flex items-center gap-1.5 px-1 py-1.5 text-xs font-medium uppercase tracking-wide text-gray-600"
      >
        Login
      </Link>
    );
  }

  return (
    <div className="relative">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 px-1 py-1.5 text-xs font-medium uppercase tracking-wide text-gray-600"
      >
        <UserRound className="h-4 w-4" />
        {currentUser?.full_name || "Profile"}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-lg border bg-white shadow-lg z-50">
          <div className="border-b px-3 py-2 text-xs text-gray-500">
            {currentUser?.email}
          </div>

          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100"
          >
            <User className="h-4 w-4" />
            Profile
          </Link>

          <Link
            to="/orders"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100"
          >
            <ShoppingBag className="h-4 w-4" />
            Order History
          </Link>

          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LogOut className="h-4 w-4" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileButton;