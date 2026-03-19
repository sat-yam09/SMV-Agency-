import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTeamMember, teamMembers } from '@/lib/team';

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    return {
      title: 'Team Profile | SMV Agency',
    };
  }

  return {
    title: `${member.name} | SMV Agency`,
    description: member.description,
  };
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    notFound();
  }

  const memberIndex = teamMembers.findIndex((entry) => entry.slug === member.slug);
  const nextMember = teamMembers[(memberIndex + 1) % teamMembers.length];
  const otherMembers = teamMembers.filter((entry) => entry.slug !== member.slug);

  return (
    <main className="min-h-screen bg-black pt-28 pb-24">
      <section className="px-4 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/#team"
            className="inline-flex items-center gap-3 border-b border-white/20 pb-2 text-xs font-mono uppercase tracking-[0.3em] text-gray-400 transition-colors hover:text-white"
          >
            Back to Team
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900">
              <div className="relative aspect-[4/5]">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover grayscale"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 md:p-8">
                <p className="text-xs font-mono uppercase tracking-[0.35em] text-gray-400">ID {member.id}</p>
                <p className="mt-3 text-2xl font-display uppercase tracking-tighter md:text-3xl">{member.role}</p>
              </div>
            </div>

            <div className="flex flex-col gap-6 md:gap-8">
              <div>
                <p className="text-sm font-mono uppercase tracking-widest text-gray-400">[ Team Profile ]</p>
                <h1 className="mt-6 text-5xl font-display font-bold uppercase tracking-tighter sm:text-6xl md:text-7xl lg:text-[6.5vw] lg:leading-[0.9]">
                  {member.name}
                </h1>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950 p-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500">Role</p>
                  <p className="mt-3 text-base text-white">{member.role}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950 p-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500">Focus</p>
                  <p className="mt-3 text-base text-white">{member.focus}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-zinc-950 p-5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500">Location</p>
                  <p className="mt-3 text-base text-white">{member.location}</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-zinc-950 p-6 md:p-8">
                <p className="text-sm font-mono uppercase tracking-widest text-gray-400">[ Placeholder Description ]</p>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-200 md:text-xl">
                  {member.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {member.specialties.map((specialty) => (
                  <div
                    key={specialty}
                    className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] px-5 py-6"
                  >
                    <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500">Specialty</p>
                    <p className="mt-4 text-lg font-display text-white">{specialty}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-mono uppercase tracking-[0.3em] text-black transition-colors hover:bg-gray-200"
                >
                  Start a Project
                </Link>
                <Link
                  href={`/team/${nextMember.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-mono uppercase tracking-[0.3em] text-white transition-colors hover:bg-white/10"
                >
                  Next Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-24 border-t border-white/10 px-4 pt-20 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">[ More Profiles ]</h2>
            <p className="text-sm text-gray-500">Each card now opens its own page with matching art direction.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {otherMembers.map((entry) => (
              <Link
                key={entry.slug}
                href={`/team/${entry.slug}`}
                className="group rounded-[2rem] border border-white/10 bg-zinc-950 p-6 transition-colors hover:bg-zinc-900"
              >
                <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500">Team Member</p>
                <h3 className="mt-4 text-3xl font-display uppercase tracking-tighter text-white">{entry.name}</h3>
                <p className="mt-2 text-sm font-mono uppercase tracking-[0.25em] text-gray-400">{entry.role}</p>
                <p className="mt-6 text-base leading-relaxed text-gray-300">{entry.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
