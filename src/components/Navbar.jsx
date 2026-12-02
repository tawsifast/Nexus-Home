"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// ✅ শুধুমাত্র Avatar এবং Button হিরোইউআই থেকে ইম্পোর্ট করা হয়েছে
import { Avatar, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { 
  IoLogOutOutline, 
  IoLogInOutline,
  IoPersonAddOutline,
  IoGridOutline, 
  IoPersonOutline, 
  IoMenuOutline, 
  IoCloseOutline 
} from "react-icons/io5";

const getDashboardPath = (role) => {
  switch (role) {
    case "owner": return "/dashboard/owner";
    case "admin": return "/dashboard/admin";
    default: return "/dashboard/tenant";
  }
};

export default function CustomNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // মোবাইল ড্রয়ার কন্ট্রোল স্টেট
  const [isAvatarMenuOpen, setIsAvatarMenuOpen] = useState(false);
  const avatarMenuRef = useRef(null);
  const pathname = usePathname();
  const { data: session } = authClient?.useSession();
  const user = session?.user;
  const userRole = user?.role || "tenant";
  const dashboardPath = getDashboardPath(userRole);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setIsAvatarMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsAvatarMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "All Properties", href: "/all-client/all-properties" },
    { label: "Service", href: "/all-client/services" },
    { label: "Blogs", href: "/all-client/blogs" },
    ...(user ? [{ label: "Dashboard", href: dashboardPath }] : []),
  ];

  const handleSignOut = async () => {
    await authClient.signOut();
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 left-0 w-full h-16 z-50 backdrop-blur-md bg-[#0a0a0f]/80 border-b border-white/5 text-white select-none">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-2">
        
        {/* Left Side: Mobile Toggle + Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          {/* কাস্টম মোবাইল হ্যামবার্গার বাটন */}
          <button 
            type="button"
            onClick={() => {
              setIsAvatarMenuOpen(false);
              setIsMenuOpen(!isMenuOpen);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="sm:hidden shrink-0 text-white text-2xl focus:outline-none focus:text-cyan-400 transition"
          >
            {isMenuOpen ? <IoCloseOutline /> : <IoMenuOutline />}
          </button>

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white font-black text-base sm:text-lg shrink-0">
              N
            </div>
            <span className="font-bold tracking-wider text-white text-base sm:text-lg uppercase whitespace-nowrap">
              Nexus<span className="text-cyan-400">Home</span>
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden sm:flex items-center gap-6 h-full">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={i}
                href={link.href}
                className={`relative py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full animate-pulse" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side: Auth Controls */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Desktop / Tablet (768px+): Exact Existing Layout */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                {/* ইউজার প্রোফাইল ইমেজ (HeroUI Avatar) */}
                <Avatar size="sm" className="w-8 h-8 sm:w-9 sm:h-9">
                  <Avatar.Image src={user?.image} alt={user?.name} />
                  <Avatar.Fallback className="bg-gradient-to-tr from-cyan-400 to-purple-500 text-white font-bold text-xs">
                    {user?.name?.charAt(0).toUpperCase()}
                  </Avatar.Fallback>
                </Avatar>

                {/* ডেটা ডেকোরেশন (Desktop Only) */}
                <div className="hidden sm:flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-white">
                    Welcome, {user?.name}
                  </span>
                  <span className="text-[10px] text-cyan-400 uppercase tracking-widest">
                    {userRole}
                  </span>
                </div>

                {/* সাইন আউট বাটন (HeroUI Button) */}
                <Button
                  onClick={handleSignOut}
                  className="hidden sm:flex bg-white/5 border border-white/10 hover:bg-rose-500/10 hover:border-rose-500/30 text-rose-400 font-medium text-xs rounded-xl px-4 h-9 flex items-center gap-1.5"
                >
                  <IoLogOutOutline size={15} /> Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-4">
                <Link href="/signin" className="text-sm text-slate-300 hover:text-white">
                  Login
                </Link>
                <Link href="/signup">
                  <Button
                    className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white"
                    size="sm"
                  >
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile (below 768px): Clickable Avatar Dropdown */}
          <div ref={avatarMenuRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                setIsAvatarMenuOpen((prev) => !prev);
              }}
              aria-label="Account menu"
              aria-haspopup="menu"
              aria-expanded={isAvatarMenuOpen}
              className={`w-9 h-9 p-[1.5px] rounded-full bg-gradient-to-br from-cyan-400 via-sky-500 to-purple-600 flex items-center justify-center active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer ${
                isAvatarMenuOpen
                  ? "shadow-[0_0_18px_rgba(34,211,238,0.45)] scale-[1.03]"
                  : "shadow-[0_0_12px_rgba(34,211,238,0.22)] hover:shadow-[0_0_16px_rgba(168,85,247,0.4)]"
              }`}
            >
              {user ? (
                <Avatar size="sm" className="w-full h-full rounded-full overflow-hidden bg-[#0e1018]">
                  <Avatar.Image src={user?.image} alt={user?.name} />
                  <Avatar.Fallback className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-600/30 bg-[#0e1018] text-cyan-300 font-bold text-xs">
                    {user?.name?.charAt(0).toUpperCase()}
                  </Avatar.Fallback>
                </Avatar>
              ) : (
                <span className="w-full h-full rounded-full bg-[#0e1018] flex items-center justify-center">
                  <IoPersonOutline className="text-[17px] text-cyan-400" />
                </span>
              )}
            </button>

            <div
              role="menu"
              className={`absolute right-0 mt-2.5 w-52 rounded-2xl bg-[#0d0e16]/95 backdrop-blur-xl border border-cyan-500/20 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.75),0_0_20px_rgba(34,211,238,0.08)] p-1.5 z-50 origin-top-right transition-all duration-200 ${
                isAvatarMenuOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
              }`}
            >
              {user ? (
                <div className="space-y-1">
                  <div className="px-3 py-2 border-b border-white/5 mb-1">
                    <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
                    <p className="text-[10px] text-cyan-400 uppercase tracking-wider">{userRole}</p>
                  </div>

                  <Link
                    role="menuitem"
                    href={`${dashboardPath}/profile`}
                    onClick={() => setIsAvatarMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition border ${
                      pathname === `${dashboardPath}/profile`
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border-cyan-500/30 text-cyan-300 font-semibold"
                        : "border-transparent text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10"
                    }`}
                  >
                    <IoPersonOutline className="text-cyan-400 text-base shrink-0" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    role="menuitem"
                    href={dashboardPath}
                    onClick={() => setIsAvatarMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition border ${
                      pathname === dashboardPath
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border-cyan-500/30 text-cyan-300 font-semibold"
                        : "border-transparent text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10"
                    }`}
                  >
                    <IoGridOutline className="text-purple-400 text-base shrink-0" />
                    <span>My Dashboard</span>
                  </Link>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsAvatarMenuOpen(false);
                      handleSignOut();
                    }}
                    className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm text-rose-400 hover:bg-rose-500/10 active:bg-rose-500/20 transition text-left cursor-pointer"
                  >
                    <IoLogOutOutline className="text-base shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <Link
                    role="menuitem"
                    href="/signin"
                    onClick={() => setIsAvatarMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition border ${
                      pathname === "/signin"
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border-cyan-500/30 text-cyan-300 font-semibold"
                        : "border-transparent text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10"
                    }`}
                  >
                    <IoLogInOutline className="text-cyan-400 text-base shrink-0" />
                    <span>Login</span>
                  </Link>

                  <Link
                    role="menuitem"
                    href="/signup"
                    onClick={() => setIsAvatarMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition border ${
                      pathname === "/signup"
                        ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border-cyan-500/30 text-cyan-300 font-semibold"
                        : "border-transparent text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10"
                    }`}
                  >
                    <IoPersonAddOutline className="text-purple-400 text-base shrink-0" />
                    <span>Register</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          Custom Mobile Drawer Overlay 
          ======================================================== */}
      <div 
        className={`fixed top-16 left-0 w-full bg-[#0a0a0f]/95 border-b border-white/5 backdrop-blur-lg pt-4 pb-8 px-6 space-y-2 z-40 transition-all duration-300 transform ${
          isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5 pointer-events-none"
        } sm:hidden`}
      >
        {navLinks.map((link, i) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={i}
              onClick={() => setIsMenuOpen(false)}
              href={link.href}
              className={`w-full block py-3 px-4 rounded-xl text-base transition-all ${
                isActive
                  ? "text-cyan-400 font-semibold bg-cyan-500/10"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          );
        })}

        {/* মোবাইল ভিউতে লগইন থাকা ইউজারের এক্সট্রা ইনফো ও লগআউট */}
        {user && (
          <div className="pt-2 border-t border-white/5 space-y-1">
            <div className="px-4 py-2">
              <p className="text-xs text-slate-500">Signed in as</p>
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-[10px] text-cyan-400 uppercase">{userRole}</p>
            </div>
            
            <Link
              onClick={() => setIsMenuOpen(false)}
              href={dashboardPath}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-slate-300 hover:bg-white/5"
            >
              <IoGridOutline className="text-purple-400" /> Dashboard
            </Link>
            
            <Link
              onClick={() => setIsMenuOpen(false)}
              href={`${dashboardPath}/profile`}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-slate-300 hover:bg-white/5"
            >
              <IoPersonOutline className="text-cyan-400" /> My Profile
            </Link>
            
            <button
              onClick={() => {
                setIsMenuOpen(false);
                handleSignOut();
              }}
              className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-sm text-rose-400 hover:bg-rose-500/10 transition text-left"
            >
              <IoLogOutOutline size={15} /> Log Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}