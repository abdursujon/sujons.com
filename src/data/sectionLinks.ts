export interface SectionLink {
  label: string
  href: string
}

export const headerLinks: SectionLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const menuLinks: SectionLink[] = [
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Github', href: 'https://github.com/abdursujon' },
  { label: 'Interests', href: '#interests' },
]
