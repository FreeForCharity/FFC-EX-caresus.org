// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

export const programs: Program[] = [
  {
    title: 'Family Education Advocacy',
    description:
      'We help families request and prepare for school meetings, bring their child’s perspective into the conversation, and ask for clear next steps.',
  },
  {
    title: 'Recreation and Scholarships',
    description: 'Helping exceptional students play, make friends, and enjoy community activities.',
  },
  {
    title: 'Family Peer Support',
    description: 'Connecting families to share experiences and practical advice.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
