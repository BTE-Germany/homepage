/* eslint-disable @next/next/no-img-element -- Discord CDN avatars, already sized by the CDN. */

/** A team member. On hover the avatar does a little jump, like a player pressing space. */
export function TeamMemberCard({ name, avatar, color }: { name: string; avatar: string; color: string }) {
    return (
        <div className="group flex flex-col items-center gap-3 text-center">
            <div className="relative">
                <span aria-hidden className="absolute inset-x-3 -bottom-2 h-2 bg-kohle/15 transition-transform duration-300 ease-snap group-hover:scale-x-75" />
                <div className="frame relative bg-papier p-1.5 transition-transform duration-300 ease-snap group-hover:-translate-y-2.5">
                    <img src={avatar} alt="" width={96} height={96} loading="lazy" className="notch notch-sm size-20 object-cover sm:size-24" />
                    <span aria-hidden className="absolute -right-1.5 -bottom-1.5 size-4 shadow-[0_0_0_3px_var(--color-sand)]" style={{ background: color }} />
                </div>
            </div>
            <span className="mt-1 max-w-full font-semibold break-words [font-stretch:108%]">{name}</span>
        </div>
    );
}
