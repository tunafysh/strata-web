"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";

type Platform = "unix" | "windows" | "cargo";

export const getPlatform = (): Platform => {
  const ua = navigator.userAgent.toLowerCase();

  if (ua.includes("windows")) return "windows";
  if (ua.includes("mac") || ua.includes("linux")) return "unix";

  return "unix";
};

const platforms = [
  {
    id: "unix",
    title: "Install Strata for Linux/macOS",
    desc: "Quick installation using the shell installer.",
    label: "Linux / macOS",
    command: "curl -fsSL https://strata.tunafysh.dev/install | sh",
  },
  {
    id: "windows",
    title: "Install Strata for Windows",
    desc: "Install directly through PowerShell.",
    label: "Windows",
    command: "irm https://strata.tunafysh.dev/install | iex",
  },
  {
    id: "cargo",
    title: "Install Strata manually",
    desc: "Recommended for bleeding-edge installations, choose this if you want the latest Strata and have a ton of patience and time to waste.",
    label: "Cargo",
    command: "cargo install --git https://github.com/tunafysh/strata strata-cli",
  },
] as const;

export default function Distributor() {
  const [selected, setSelected] = useState<Platform>("unix");
  const [copied, setCopied] = useState<Platform | null>(null);

  useEffect(() => {
    setSelected(getPlatform());
  }, []);

  return (
    <div className="flex w-full h-40 gap-2 items-stretch">
      {platforms.map((platform) => {
        const active = selected === platform.id;

        return (
          <motion.div
            key={platform.id}
            onClick={() => setSelected(platform.id)}
            animate={{
              width: active ? "100%" : "44px",
            }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 30,
            }}
            className={`
                relative shrink-0 overflow-hidden rounded-md border cursor-pointer
                ${active ? "bg-secondary border-primary" : "bg-card border-border"}
            `}
          >
            {/* Book spine: always exists */}
            <div
              className={`
    absolute inset-y-0 left-0 w-11
    flex items-center justify-center
    border-r transition-colors
    ${active ? "border-primary/20" : "border-border"}
  `}
            >
              <span className="block shrink-0 -rotate-90 whitespace-nowrap text-xs font-semibold">
                {platform.label}
              </span>
            </div>

            {/* Expanded contents */}
            <motion.div
              animate={{
                opacity: active ? 1 : 0,
                x: active ? 0 : 12,
              }}
              transition={{ duration: 0.2 }}
              className="absolute inset-y-0 left-11 right-0 p-4 flex flex-col justify-between"
              style={{ pointerEvents: active ? "auto" : "none" }}
            >
              <div>
                <p className="text-sm font-semibold">{platform.title}</p>
                <p className="text-xs text-muted-foreground">{platform.desc}</p>
              </div>

              <motion.div
                animate={{
                  borderColor:
                    copied === platform.id ? "#22c55e" : "var(--border)",
                  boxShadow:
                    copied === platform.id
                      ? "0 0 16px rgba(34, 197, 94, 0.25)"
                      : "0 0 0px transparent",
                }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 min-w-0 bg-background border rounded-md p-3"
              >
                <code className="text-xs flex-1 min-w-0 overflow-x-auto whitespace-nowrap">
                  {platform.command}
                </code>

                <Button
                  onClick={async (event) => {
                    event.stopPropagation();
                    await navigator.clipboard.writeText(platform.command);
                    setCopied(platform.id);
                    setTimeout(() => setCopied(null), 1800);
                  }}
                  className="text-xs font-semibold"
                >
                  {copied === platform.id ? "Copied!" : "Copy"}
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
