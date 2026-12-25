"use client";

import Logo from "./Logo";
import Link from "next/link";
import { useState, useEffect } from 'react';
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Events", href: "/events" },
  // { label: "About", href: "/about" }, // We'll ignore this for now
  { label: "Articles", href: "/articles" },
];

export default function Header() {
  const pathname = usePathname();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [isMobileScreen, setIsMobileScreen] = useState(false);
  useEffect(() => {
    const resizeWindow = () => {
      setIsMobileScreen(window.innerWidth <= 600);
    };

    resizeWindow();
    window.addEventListener('resize', resizeWindow);

    return () => window.removeEventListener('resize', resizeWindow);
  }, []);


  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-3 font-bold text-slate-900"
        >
          <Logo src="/logo_1.png" />
          <span className="flex flex-col leading-tight">
            <span>AWSSBG</span>
            <span className="text-[10px] font-normal text-slate-500">
              University of Khartoum
            </span>
          </span>
        </Link>
        {isMobileScreen ? (
          <>
            <div className="flex h-6 w-6 cursor-pointer flex-col justify-center gap-[5px]" onClick={() => { setIsDrawerOpen(!isDrawerOpen) }}>
              <span className={`block h-[2px] w-[25px] rounded-[5px] bg-black transition-all duration-300 ${isDrawerOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-[25px] rounded-[5px] bg-black transition-all duration-300 ${isDrawerOpen ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-[25px] rounded-[5px] bg-black transition-all duration-300 ${isDrawerOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </div>
            {isDrawerOpen && (
              <>
                <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: '0', left: '0' }} onClick={() => { setIsDrawerOpen(false); }}></div>
                <nav className="fixed inset-x-0 top-20 z-40 flex flex-col gap-4 border-b border-t border-slate-200 bg-white px-6 py-4 text-sm shadow-md">
                  {links.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsDrawerOpen(false)}
                        className={
                          isActive
                            ? "w-fit border-b-2 border-purple-500 font-semibold text-slate-900"
                            : "text-slate-500 hover:text-slate-900"
                        }
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </>
            )}
          </>
        ) : (
          <nav className="flex gap-8 text-sm">
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isActive
                      ? "border-b-2 border-purple-500 font-semibold text-slate-900"
                      : "text-slate-500 hover:text-slate-900"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )
        }
      </div >
    </header >
  );
}
