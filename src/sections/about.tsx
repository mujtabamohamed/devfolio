import { GithubIcon } from "@/components/ui/github";
import { LinkedinIcon } from "@/components/ui/linkedin";
import { Separator } from "@/components/ui/separator";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function About() {
  return (
    <section className="space-y-0" id="about">
      {/* Social Links */}
      <Separator />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-4">
        <Link
          target="_blank"
          href="https://github.com/mujtabamohamed"
          className="flex items-center justify-between border-b sm:border-r sm:border-b-0 p-4 sm:p-6 hover:bg-accent/15 transition-colors"
        >
          <div className="flex items-center gap-4">
            <Image
              src="/tech-icons/Github.svg"
              alt="GitHub"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-md sm:rounded-lg border border-card flex-shrink-0"
            />

            <div className="flex flex-col">
              <div className="font-medium text-lg sm:text-xl">GitHub</div>
              <div className="text-xs text-muted-foreground">
                @mujtabamohamed
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-6 w-6 flex-shrink-0" />
        </Link>

        <Link
          target="_blank"
          href="https://www.linkedin.com/in/mujtaba-mohamed/"
          className="flex items-center justify-between sm:border-l p-4 sm:p-6 hover:bg-accent/15 transition-colors"
        >
          <div className="flex items-center gap-4">
            <Image
              src="/tech-icons/LinkedIn.svg"
              alt="LinkedIn"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-md sm:rounded-lg border border-card bg-[#fff] flex-shrink-0"
            />

            <div className="flex flex-col">
              <div className="font-medium text-lg sm:text-xl">LinkedIn</div>
              <div className="text-xs text-muted-foreground">
                @mujtabamohamed
              </div>
            </div>
          </div>
          <ArrowUpRight className="h-6 w-6 flex-shrink-0" />
        </Link>
      </div>
      <Separator />

      {/* About Content */}
      <div className="mt-8">
        <Separator />
        <h2 className="text-2xl md:text-3xl font-semibold px-4 md:px-6">
          About
        </h2>
        <Separator />

        <ul className="space-y-2 text-sm leading-relaxed px-4 py-4 md:px-6 md:py-4 text-foreground list-disc list-outside ml-4">
          <p className="marker:text-muted-foreground pl-0 marker:text-xs">
            Hi there! I am a full-stack developer with expertise in building
            AI-driven, scalable applications. I build automations that keeps
            enterprise systems running smoothly by day and tinker with strange
            little side projects by night. Occasionally both happen at the same
            time.
          </p>

          <p className="marker:text-muted-foreground pl-0 marker:text-xs">
            I am currently a Software Developer at Accenture, where I work on
            the SAP Basis team, building tools that keep production systems
            humming. Previously, I interned at WeCommit, where I scaled a hotel
            data pipeline to 10,000+ records and built an SNS automation system.
          </p>

          <p className="marker:text-muted-foreground pl-0 marker:text-xs">
            In my free time, I lift weights, play football, and go down way too
            many history and geopolitics rabbit holes.
          </p>
        </ul>
      </div>
      <Separator />
    </section>
  );
}
