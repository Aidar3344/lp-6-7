import { LinkedInIcon, GoogleIcon, TwitterIcon } from './Icons'

const socialIcons = { linkedin: LinkedInIcon, google: GoogleIcon, twitter: TwitterIcon }

/** Team member: photo (lavender placeholder when missing), name, role, socials. */
export default function TeamCard({ name, role, photo, socials = [], aspect = 'aspect-square' }) {
  return (
    <article>
      {photo ? (
        <img src={photo} alt={name} className={`w-full rounded object-cover ${aspect}`} />
      ) : (
        <div className={`w-full rounded bg-lavender ${aspect}`} aria-hidden="true" />
      )}
      <h3 className="mt-[27px] text-2xl leading-8 font-semibold text-heading">{name}</h3>
      <p className="mt-1 text-xl text-gray-text">{role}</p>
      {socials.length > 0 && (
        <ul className="mt-4 flex gap-2">
          {socials.map(({ type, href }) => {
            const Icon = socialIcons[type]
            return (
              <li key={type}>
                <a
                  href={href}
                  aria-label={type}
                  className="inline-flex size-8 items-center justify-center rounded-full bg-lavender text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <Icon />
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}
