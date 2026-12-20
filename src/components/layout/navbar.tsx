"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import StrataLogo from "../ui/logo";
import Themetoggle from "./theme-selector";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass =
    "relative text-foreground hover:text-primary font-bold text-md hover:no-underline after:absolute after:bottom-0 after:left-1/2 after:h-0.75 after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-all after:duration-300 hover:after:w-3/4";

  const links = [
    {
      label: "Repository",
      action: () =>
        window.open(
          "https://github.com/tunafysh/strata",
          "_blank",
          "noopener,noreferrer",
        ),
    },
    {
      label: "Documentation",
      action: () => router.push("/docs"),
    },
    {
      label: "Issues",
      action: () =>
        window.open(
          "https://github.com/tunafysh/strata/issues",
          "_blank",
          "noopener,noreferrer",
        ),
    },
  ];

  return (
    <nav className="relative w-full min-h-20 bg-secondary border-b-2 px-4 sm:px-6 flex items-center justify-between">
      {/* Branding */}
      <div className="flex items-center shrink-0">
        <div className="w-10 h-14 flex items-center justify-center">
          <StrataLogo variant="symbol" size={48} animated />
        </div>

        <h1 className="font-bold text-lg sm:text-xl ml-3 sm:ml-6 tracking-widest">
          STRATA
        </h1>
      </div>

      {/* Desktop navigation */}
      <div className="hidden md:flex items-center gap-2 lg:gap-4">
        {links.map((link) => (
          <Button
            key={link.label}
            variant="link"
            className={linkClass}
            onClick={link.action}
          >
            {link.label}
          </Button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Themetoggle />

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full z-50 bg-secondary border-b-2 shadow-lg flex flex-col p-4 gap-2 md:hidden">
          {links.map((link) => (
            <Button
              key={link.label}
              variant="ghost"
              className="justify-start font-bold"
              onClick={() => {
                link.action();
                setMenuOpen(false);
              }}
            >
              {link.label}
            </Button>
          ))}
        </div>
      )}
    </nav>
  );
}
