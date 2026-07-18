import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import {ChevronDown, Factory, Gavel, Globe2, Home, LayoutDashboard, LogOut, Menu, Moon, ShoppingBag, Store, Sun, User, X} from "lucide-react";
import { useTheme } from "../context/themeContext";
import { logoutAction } from "../redux/slices/authSlice";
const Header = () => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = useSelector((state) => state.users.currentUser);
  const user = currentUser;

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const isRtl = i18n.language === "ar";

  const navLinks = [
    { to: "/", label: t("header.home"), icon: Home },
    { to: "/market-place", label: t("header.marketplace"), icon: ShoppingBag },
    
  ];

  const initials = (user?.name || user?.email || "?")
    .split(/[ @]/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const toggleLang = () => {
    const next = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  const handleLogout = () => {
    setAccountOpen(false);
    Swal.fire({
      title: t("header.sure"),
      text: t("header.out"),
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: t("header.logout"),
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#057962",
      cancelButtonText: t("header.cancel"),
      background: theme==="dark" ? "#1f2937" : "#fff",
      color: theme==="dark" ? "#f9fafb" : "#111827",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
            await dispatch(logoutAction()).unwrap();
            navigate("/");
        } catch (err) {
        console.error("Logout failed:", err);
      } 
      }
    });
  };

  const NavLink = ({ to, label, icon: Icon, mobile = false }) => {
    const active = isActive(to);

    return (
      <Link
        to={to}
        onClick={closeMenus}
        className={
          mobile
            ? `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold transition-colors ${
                active
                  ? "text-[#034c80] bg-blue-100 dark:text-blue-400 hover:text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-200 dark:text-gray-300 dark:hover:bg-gray-200"
              }`
            : `group relative inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                active
                  ? " text-[#034c80] bg-blue-100 dark:text-blue-400 hover:text-blue-700"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-gray-300"
              }`
        }
      >
        <Icon size={mobile ? 17 : 15} />
        {label}
      </Link>
    );
  };

  const UtilityButton = ({ onClick, title, children, className = "" }) => (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-gray-100 bg-white text-gray-600 shadow-sm transition-colors hover:bg-gray-50 hover:text-[#00382D] dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-emerald-300 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <header
  dir={isRtl ? "rtl" : "ltr"}
  className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-xl dark:border-gray-800 dark:bg-slate-900/90"
>
  <div className="mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex h-16 items-center justify-between gap-3">
      <Link
        to="/"
        onClick={closeMenus}
        className="group flex min-w-0 items-center gap-3"
      >
        
        <div className="hidden leading-tight sm:block">
          <span className="block text-lg font-black tracking-tight text-black dark:text-white">
            {t("header.brand")}
          </span>
          <span className="block text-[11px] font-bold text-gray-400 dark:text-gray-200">
            {t("header.brandSub")}
          </span>
        </div>
      </Link>
      <nav className="hidden items-center gap-1 lg:flex">
        {navLinks.map((link) => (
          <NavLink key={link.to} {...link} />
        ))}
      </nav>
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 sm:flex">
          <UtilityButton
            onClick={() => toggleTheme()}
            title={theme === "dark" ? t("header.lightMode") : t("header.darkMode")}
          >
            {theme === "dark" ? (
              <Sun size={17} className="text-amber-400" />
            ) : (
              <Moon size={17} />
            )}
          </UtilityButton>
          <button
            type="button"
            onClick={toggleLang}
            title={t("header.language")}
            className="inline-flex h-10 items-center gap-2 rounded-2xl border border-gray-100 bg-white px-3 text-xs font-black text-gray-600 shadow-sm transition-colors hover:bg-gray-50 hover:text-blue-900 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
          >
            <Globe2 size={15} />
            {i18n.language === "en" ? "AR" : "EN"}
          </button>
        </div>
        {user ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountOpen((open) => !open)}
              className="flex h-10 items-center gap-2 rounded-2xl border border-gray-100 bg-white px-2 pe-3 text-sm font-bold text-gray-700 shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800"
              aria-expanded={accountOpen}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-blue-900 text-[11px] font-black text-white dark:bg-blue-500 dark:text-gray-950">
                {initials}
              </span>
              <span className="hidden max-w-28 truncate md:block">
                {user.name || t("header.account")}
              </span>
              <ChevronDown
                size={14}
                className={`transition-transform ${accountOpen ? "rotate-180" : ""}`}
              />
            </button>
            {accountOpen && (
              <div className="absolute  end-0 top-12 w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-gray-900/10 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/30">
                <div className="px-3 py-2">
                  <p className="truncate text-sm font-black text-gray-900 dark:text-gray-100">
                    {user.name || user.businessName || t("header.account")}
                  </p>
                  <p className="truncate text-xs font-semibold text-gray-400 dark:text-gray-500">
                    {user.email || t("header.signedIn")}
                  </p>
                </div>
                <Link
                  to="/dashboard"
                  onClick={closeMenus}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-900 dark:text-gray-300 dark:hover:bg-blue-950/40 dark:hover:text-blue-300"
                >
                  <LayoutDashboard size={16} />
                  {t("header.dashboard")}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-start text-sm font-bold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                >
                  <LogOut size={16} />
                  {t("header.logout")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            onClick={closeMenus}
            className="hidden items-center gap-2 rounded-2xl bg-blue-900 px-4 py-2.5 text-sm font-black text-white shadow-sm transition-colors hover:bg-blue-800 dark:bg-blue-700 dark:text-white dark:hover:bg-blue-600 sm:inline-flex"
          >
            <User size={16} />
            {t("header.Sign_In")}
          </Link>
        )}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-gray-100 bg-white text-gray-700 shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
          aria-label={t("header.menu")}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
  </div>
  <div
    className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-slate-900 lg:hidden ${
      menuOpen ? "max-h-[34rem] opacity-100" : "max-h-0 opacity-0"
    }`}
  >
    <div className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6">
      <nav className="grid gap-1">
        {navLinks.map((link) => (
          <NavLink key={link.to} {...link} mobile />
        ))}
      </nav>
      <div className="grid grid-cols-2 gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
        <button
          type="button"
          onClick={() => toggleTheme()}
          className="flex items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-gray-50 px-3 py-3 text-xs font-black text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200"
        >
          {theme === "dark" ? (
            <Sun size={15} className="text-amber-400" />
          ) : (
            <Moon size={15} />
          )}
          {theme === "dark" ? t("header.lightMode") : t("header.darkMode")}
        </button>
        <button
          type="button"
          onClick={toggleLang}
          className="flex items-center justify-center gap-2 rounded-2xl border border-gray-100 bg-gray-50 px-3 py-3 text-xs font-black text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200"
        >
          <Globe2 size={15} />
          {i18n.language === "en"
            ? t("header.arabic")
            : t("header.english")}
        </button>
      </div>
      {!user && (
        <Link
          to="/login"
          onClick={closeMenus}
          className="flex items-center justify-center gap-2 rounded-2xl bg-blue-900 px-4 py-3 text-sm font-black text-white transition-colors hover:bg-blue-800 dark:bg-blue-700 dark:text-white"
        >
          <User size={16} />
          {t("header.Sign_In")}
        </Link>
      )}
    </div>
  </div>
</header>
  );
};

export default Header;
