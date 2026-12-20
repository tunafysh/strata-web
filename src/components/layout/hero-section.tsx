import ConfigExample from "./config-example";
import Distributor from "./distributor";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] bg-radial from-accent/40 to-background flex flex-col lg:flex-row items-center justify-between gap-16 px-6 sm:px-12 lg:px-24 py-16 lg:py-24">
      {/* Hero copy */}
      <div className="flex flex-col gap-5 w-full max-w-xl shrink-0">
        <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-strata-raspberry tracking-tight">
          Infrastructure provisioning.
          <br />
          Enhanced.
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
          A Rust-powered infrastructure orchestration engine. Define your
          infrastructure with Starlark, orchestrate providers, and manage
          Terraform-compatible resources through one cohesive workflow.
        </p>

        <div className="pt-2">
          <Distributor />
        </div>
      </div>

      {/* Configuration preview */}
      <div className="w-full min-w-0 lg:flex-1 lg:max-w-2xl">
        <ConfigExample />
      </div>
    </section>
  );
}
