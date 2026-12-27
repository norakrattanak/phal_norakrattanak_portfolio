import type { Metadata } from "next";
import { Award, BookOpen, Briefcase, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { PROFILE } from "@/data/profile";
import {
  CERTIFICATIONS,
  EDUCATION,
  ENGAGEMENTS,
  EXPERIENCE_ROLES,
  LANGUAGES,
  MINISTERIAL_RECOGNITION,
  SKILL_GROUPS,
  TOOL_GROUPS,
  TRAINING,
} from "@/data/experience";
import { getMediaById } from "@/data/gallery";
import { ToolIcon } from "@/components/ToolIcon";

export const metadata: Metadata = {
  title: "Experience & Credentials",
  description:
    "Career timeline since 2020, Ministerial Recognition by H.E. Huot Hak, organizing & volunteer engagements, training, and global marketing & AI certifications of Phal Norakrattanak.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  const portrait = getMediaById(PROFILE.portraitId);
  const awardPhoto = getMediaById(MINISTERIAL_RECOGNITION.photoId);
  const hallPhoto = getMediaById(MINISTERIAL_RECOGNITION.secondaryPhotoId);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8 sm:pt-20">
      {/* ABOUT INTRO */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
            About &amp; Background
          </p>
          <h1 className="display-xl mt-3 text-4xl uppercase sm:text-6xl">
            Phal <span className="text-[var(--accent)]">Norakrattanak</span>
          </h1>
          <p className="khmer-text mt-2 text-lg font-medium text-[var(--fg-muted)]">
            {PROFILE.khmerName} · {PROFILE.secondaryRole}
          </p>

          <p className="mt-6 text-base font-medium leading-relaxed text-[var(--fg)] sm:text-lg">
            {PROFILE.aboutIntro}
          </p>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
            {PROFILE.aboutParagraphs.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>

          <blockquote className="mt-6 border-l-2 border-[var(--accent)] pl-4 text-sm italic text-[var(--fg-muted)]">
            {PROFILE.philosophy}
          </blockquote>
        </div>

        <div className="lg:col-span-5">
          <div className="studio-card overflow-hidden rounded-3xl">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={portrait.full}
                alt={portrait.title}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="border-t border-[var(--border)] p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-bright)]">
                {PROFILE.location}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--fg)]">
                {PROFILE.headlineRole}
              </p>
              <p className="mt-0.5 text-xs text-[var(--fg-faint)]">
                Ministry of Tourism Annual Conference 2025–2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE 5 HATS STRIP */}
      <section className="mt-20 border-t border-[var(--border)] pt-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
              Multidisciplinary Range
            </p>
            <h2 className="display-lg mt-2 text-3xl uppercase sm:text-4xl">
              Five Hats, <span className="text-[var(--accent)]">One System</span>
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--fg-muted)] sm:text-sm">
            Continuous growth from camera operation and drone piloting to team leadership,
            event organization, digital strategy, and AI integration.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {PROFILE.fiveHats.map((hat) => {
            const media = getMediaById(hat.imageId);
            return (
              <div
                key={hat.role}
                className="studio-card group overflow-hidden rounded-3xl"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img
                    src={media.thumb}
                    alt={`${hat.role} — ${media.title}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[var(--fg)]">{hat.role}</h3>
                  <p className="mt-1 text-xs leading-snug text-[var(--fg-muted)]">
                    {hat.tagline}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* MINISTERIAL RECOGNITION SPOTLIGHT */}
      <section className="mt-20 border-t border-[var(--border)] pt-16">
        <div className="studio-card overflow-hidden rounded-3xl border-[var(--accent-border)]">
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="cobalt-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold">
                  <Award className="h-3.5 w-3.5" />
                  <span>{MINISTERIAL_RECOGNITION.date}</span>
                </div>
                <h2 className="display-lg mt-5 text-3xl uppercase sm:text-4xl">
                  {MINISTERIAL_RECOGNITION.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-[var(--accent-bright)]">
                  {MINISTERIAL_RECOGNITION.honorer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)] sm:text-base">
                  {MINISTERIAL_RECOGNITION.summary}
                </p>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)]">
                <img
                  src={hallPhoto.thumb}
                  alt={hallPhoto.title}
                  className="aspect-[21/9] w-full object-cover"
                />
              </div>
            </div>

            <div className="border-t border-[var(--border)] lg:col-span-5 lg:border-t-0 lg:border-l">
              <img
                src={awardPhoto.full}
                alt={awardPhoto.title}
                className="h-full min-h-[340px] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CAREER TIMELINE */}
      <section className="mt-20 border-t border-[var(--border)] pt-16">
        <div className="mb-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
              2020 – Present
            </p>
            <h2 className="display-lg text-3xl uppercase sm:text-4xl">
              Professional <span className="text-[var(--accent)]">Experience</span>
            </h2>
          </div>
        </div>

        <div className="space-y-4">
          {EXPERIENCE_ROLES.map((item) => (
            <div
              key={`${item.organization}-${item.period}`}
              className="studio-card grid gap-4 rounded-3xl p-6 sm:p-7 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold text-[var(--accent-bright)]">
                  {item.period}
                </span>
                <h3 className="mt-1 text-lg font-bold text-[var(--fg)]">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--fg-muted)]">
                  {item.organization}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)]">
                  {item.track}
                </p>
              </div>
              <ul className="space-y-2.5 md:col-span-8 md:border-l md:border-[var(--border)] md:pl-6">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg-muted)]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ENGAGEMENTS + TRAINING */}
      <section className="mt-20 border-t border-[var(--border)] pt-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
                  Organizing &amp; Volunteering
                </p>
                <h2 className="display-md text-2xl uppercase sm:text-3xl">
                  Selected Engagements
                </h2>
              </div>
            </div>
            <div className="studio-card rounded-3xl p-6">
              {ENGAGEMENTS.map((e) => (
                <div
                  key={e.title}
                  className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-[var(--border)] py-3.5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--accent-bright)]">
                    {e.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-[var(--fg)]">{e.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{e.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
                  Short Courses &amp; Internships
                </p>
                <h2 className="display-md text-2xl uppercase sm:text-3xl">
                  Training ({TRAINING.length})
                </h2>
              </div>
            </div>
            <div className="studio-card rounded-3xl p-6">
              {TRAINING.map((t) => (
                <div
                  key={t.title}
                  className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-[var(--border)] py-3.5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--accent-bright)]">
                    {t.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-snug text-[var(--fg)]">{t.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{t.provider}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS, SKILLS & EDUCATION */}
      <section className="mt-20 border-t border-[var(--border)] pt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* 6 Global Certifications */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-bright)]">
                  Keep Doing &amp; Keep Learning
                </p>
                <h2 className="display-md text-2xl uppercase sm:text-3xl">
                  Certifications ({CERTIFICATIONS.length})
                </h2>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="studio-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <span className="cobalt-pill inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
                      {cert.category}
                    </span>
                    <h3 className="mt-3 text-sm font-bold leading-snug text-[var(--fg)]">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs text-[var(--fg-muted)]">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills + Education + Languages */}
          <div className="space-y-6 lg:col-span-5">
            <div className="studio-card rounded-3xl p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                Skills Matrix
              </h3>
              <div className="mt-5 space-y-5">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.title}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                      {group.title}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="studio-pill rounded-full px-3 py-1 text-xs text-[var(--fg-muted)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="studio-card rounded-3xl p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                Software &amp; AI Stack
              </h3>
              <div className="mt-5 space-y-5">
                {TOOL_GROUPS.map((group) => (
                  <div key={group.id}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--fg)]">
                      {group.title}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {group.items.map((tool) => (
                        <span
                          key={tool.name}
                          title={`${tool.name} — ${tool.role}`}
                          className="studio-pill inline-flex items-center gap-2 rounded-full py-1 pl-1.5 pr-3 text-xs font-medium text-[var(--fg-muted)]"
                        >
                          <ToolIcon name={tool.name} size="sm" />
                          <span>{tool.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="studio-card rounded-3xl p-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent-bright)]" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                  Education &amp; Languages
                </h3>
              </div>
              <div className="mt-4 space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-bold text-[var(--fg)]">
                      {edu.degree}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                      {edu.school}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--fg-faint)]">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border)] pt-4">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 px-3.5 py-2.5"
                  >
                    <span className="block text-sm font-bold text-[var(--fg)]">
                      {lang.name}
                    </span>
                    <span className="block font-mono text-[11px] text-[var(--accent-bright)]">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
