
import Link from "next/link";
import StrataLogo from "../ui/logo";

const projectLinks = [
  { label: "GitHub", href: "https://github.com/tunafysh/strata" },
  { label: "Releases", href: "https://github.com/tunafysh/strata/releases" },
  { label: "Contributing", href: "https://github.com/tunafysh/strata/blob/main/CONTRIBUTING.md" },
  { label: "AGPL-3.0 License", href: "https://github.com/tunafysh/strata/blob/main/LICENSE" },
];

const resourceLinks = [
  { label: "Getting Started", href: "/docs" },
  { label: "Providers", href: "/docs/providers" },
  { label: "Configuration", href: "/docs/configuration" },
  { label: "CLI Reference", href: "/docs/cli" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <StrataLogo size={48} />

            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              An infrastructure orchestration engine written in Rust,
              configurable with Starlark and compatible with Terraform.
            </p>

            <p className="text-xs text-muted-foreground">
                Made with <span className="text-primary">♥</span> by me :3
            </p>
          </div>

          {/* Project */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold">Project</h3>

            <div className="flex flex-col gap-3">
              {projectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold">Resources</h3>

            <div className="flex flex-col gap-3">
              {resourceLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

        </div>

        <div className="mt-16 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            not &copy; 2027 Strata Contributors.
          </p>

          <p className="text-xs text-muted-foreground">
            All rights are not reserved cuz we have no money yet :/
            Copyright is expensive. Good thing we have AGPL.
          </p>
        </div>

      </div>
    </footer>
  );
}
