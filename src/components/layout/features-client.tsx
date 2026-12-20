"use client";

import { Blocks, Layers3, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import CodeHighlight from "./code-highlight";

export interface Feature {
  number: string;
  icon: "blocks" | "layers" | "play";
  title: string;
  description: string;
  tags: string[];
  filename: string;
  language: string;
  code: string;
}

interface FeaturesClientProps {
  features: Feature[];
}

export default function FeaturesClient({ features }: FeaturesClientProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="w-full px-6 sm:px-12 lg:px-24 py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-strata-raspberry">
            Under the hood
          </span>

          <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Built around the way infrastructure actually works.
          </h2>

          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            A programmable configuration layer, a flexible provider
            architecture, and an execution engine designed to bring everything
            together.
          </p>
        </motion.div>

        <div className="flex flex-col border-t">
          {features.map((feature) => {
            const Icon = {
              blocks: Blocks,
              layers: Layers3,
              play: Play,
            }[feature.icon];

            return (
              <motion.article
                key={feature.number}
                initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : 0.08,
                }}
                className="grid lg:grid-cols-2 gap-10 lg:gap-20 py-14 border-b items-center"
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-strata-raspberry">
                      {feature.number}
                    </span>
                    <div className="h-px w-10 bg-border" />
                    <Icon className="size-5 text-muted-foreground" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed max-w-lg">
                    {feature.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {feature.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1.5 rounded-md border bg-muted/30 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="rounded-xl border bg-card overflow-hidden shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
                      <span className="text-xs font-mono text-muted-foreground">
                        {feature.filename}
                      </span>

                      <span className="text-xs text-strata-raspberry">
                        STRATA
                      </span>
                    </div>

                    <CodeHighlight
                      code={feature.code}
                      language={feature.language}
                      className="overflow-x-auto p-5 text-sm leading-7 [&_pre]:bg-transparent!"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
