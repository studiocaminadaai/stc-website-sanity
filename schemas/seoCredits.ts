import {defineField, defineType} from 'sanity'

// Awards and press mentions for SEO / AIO. Used in the site-wide Studio Identity (all awards and press)
// and on each project (only that project's). The website writes them into the JSON-LD graph, the
// crawler fallback text and llms.txt at build time, so a Cloudflare deploy is needed to publish changes.

export const awardItem = defineType({
  name: 'awardItem',
  title: 'Award',
  type: 'object',
  fields: [
    defineField({name: 'award', title: 'Award', type: 'string', description: 'e.g. D&AD Awards', validation: (Rule) => Rule.required()}),
    defineField({name: 'level', title: 'Level / Prize', type: 'string', description: 'e.g. Wood Pencil, Gold'}),
    defineField({name: 'category', title: 'Category', type: 'string', description: 'e.g. Packaging Design'}),
    defineField({name: 'year', title: 'Year', type: 'string', description: 'Year of the award, e.g. 2010'}),
    defineField({name: 'projectName', title: 'Project', type: 'string', description: 'e.g. Globus x Caminada'}),
    defineField({name: 'url', title: 'Proof link', type: 'url', description: 'Page of the award organiser or an archive that lists the win.'}),
  ],
  preview: {
    select: {award: 'award', level: 'level', year: 'year', projectName: 'projectName'},
    prepare: ({award, level, year, projectName}) => ({
      title: [award, level].filter(Boolean).join(', '),
      subtitle: [year, projectName].filter(Boolean).join(' · '),
    }),
  },
})

export const pressItem = defineType({
  name: 'pressItem',
  title: 'Press mention',
  type: 'object',
  fields: [
    defineField({name: 'title', title: 'Headline', type: 'string', validation: (Rule) => Rule.required()}),
    defineField({name: 'publication', title: 'Publication', type: 'string', description: 'e.g. Dezeen, Hochparterre'}),
    defineField({name: 'date', title: 'Date', type: 'date'}),
    defineField({name: 'projectName', title: 'Project', type: 'string'}),
    defineField({name: 'url', title: 'Link', type: 'url'}),
  ],
  preview: {
    select: {title: 'title', publication: 'publication', date: 'date'},
    prepare: ({title, publication, date}) => ({title, subtitle: [publication, date].filter(Boolean).join(' · ')}),
  },
})
