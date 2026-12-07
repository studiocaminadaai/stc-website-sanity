// Document types for a musician site (Site Profile = musician), e.g. remocaminada.com.
// Shown in the Studio only when SANITY_STUDIO_PROFILE=musician (see structure.ts); NOUM and OREM never see them.
// The website build (scripts/generate-seo.mjs) turns them into /concerts/<key>/ and /music/<key>/ pages
// with MusicEvent / MusicAlbum / MusicRecording data, the sitemap and llms.txt. Changes need a Retry deployment.
import {defineField, defineType} from 'sanity'
import {withTranslations} from './i18n'

const slugRule = (Rule: any) =>
  Rule.required().regex(/^[a-z0-9-]+$/, {name: 'lowercase letters, digits and dashes'})

export const concert = defineType({
  name: 'concert',
  title: 'Concert',
  type: 'document',
  fields: [
    ...withTranslations(defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()})),
    defineField({name: 'key', title: 'Link key', type: 'string', description: 'Part of the address: /concerts/<key>/, e.g. 2027-05-14-zurich-tonhalle', validation: slugRule}),
    defineField({name: 'startDate', title: 'Start (date and time)', type: 'datetime', validation: (Rule) => Rule.required()}),
    defineField({name: 'endDate', title: 'End (date and time)', type: 'datetime'}),
    defineField({name: 'doorTime', title: 'Doors open', type: 'datetime'}),
    defineField({name: 'timeZone', title: 'Time zone', type: 'string', initialValue: 'Europe/Zurich'}),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'scheduled',
      options: {list: [
        {title: 'Scheduled', value: 'scheduled'}, {title: 'Cancelled', value: 'cancelled'},
        {title: 'Postponed (new date not known)', value: 'postponed'}, {title: 'Rescheduled', value: 'rescheduled'},
      ], layout: 'radio'},
    }),
    defineField({name: 'previousStartDate', title: 'Previous start (only when rescheduled)', type: 'datetime', hidden: ({parent}: any) => parent?.status !== 'rescheduled'}),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'object',
      fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'streetAddress', title: 'Street', type: 'string'}),
        defineField({name: 'postalCode', title: 'Postal code', type: 'string'}),
        defineField({name: 'addressLocality', title: 'Town', type: 'string'}),
        defineField({name: 'addressRegion', title: 'Region / Canton', type: 'string'}),
        defineField({name: 'addressCountry', title: 'Country (2-letter code)', type: 'string', description: 'e.g. CH'}),
        defineField({name: 'url', title: 'Venue website', type: 'url'}),
      ],
    }),
    defineField({
      name: 'performers',
      title: 'Other performers',
      type: 'array',
      description: 'Named on the page and in the event data (remocaminada.com rule). The artist of the site is added automatically.',
      of: [{type: 'object', name: 'performer', fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'role', title: 'Role', type: 'string', description: 'e.g. Piano, Conductor'}),
        defineField({name: 'isGroup', title: 'Ensemble / orchestra', type: 'boolean', initialValue: false}),
        defineField({name: 'url', title: 'Website', type: 'url'}),
      ], preview: {select: {title: 'name', subtitle: 'role'}}}],
    }),
    defineField({
      name: 'organizer',
      title: 'Organizer',
      type: 'object',
      fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'url', title: 'Website', type: 'url'}),
      ],
    }),
    defineField({
      name: 'program',
      title: 'Programme',
      type: 'array',
      of: [{type: 'object', name: 'work', fields: [
        defineField({name: 'title', title: 'Work', type: 'string'}),
        defineField({name: 'composer', title: 'Composer', type: 'string'}),
      ], preview: {select: {title: 'title', subtitle: 'composer'}}}],
    }),
    defineField({
      name: 'tickets',
      title: 'Tickets',
      type: 'object',
      fields: [
        defineField({name: 'url', title: 'Ticket link', type: 'url'}),
        defineField({name: 'price', title: 'Price (lowest)', type: 'number'}),
        defineField({name: 'currency', title: 'Currency', type: 'string', initialValue: 'CHF'}),
        defineField({name: 'availability', title: 'Availability', type: 'string', initialValue: 'InStock', options: {list: [
          {title: 'On sale', value: 'InStock'}, {title: 'Few left', value: 'LimitedAvailability'},
          {title: 'Sold out', value: 'SoldOut'}, {title: 'Not yet on sale', value: 'PreOrder'}, {title: 'Free entry', value: 'Free'},
        ]}}),
        defineField({name: 'validFrom', title: 'On sale from', type: 'datetime'}),
      ],
    }),
    ...withTranslations(defineField({name: 'description', title: 'Short description', type: 'text', rows: 4})),
    defineField({name: 'image', title: 'Image (share image)', type: 'image', options: {hotspot: true}}),
    defineField({name: 'isPrivate', title: 'Private event (not open to the public)', type: 'boolean', initialValue: false, description: 'Private events get a page but no event data for Google (Google only accepts public events).'}),
    defineField({name: 'isOffline', title: 'Offline (not on the website)', type: 'boolean', initialValue: false}),
  ],
  orderings: [{title: 'Date, newest first', name: 'dateDesc', by: [{field: 'startDate', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', date: 'startDate', town: 'venue.addressLocality', venue: 'venue.name', media: 'image'},
    prepare: ({title, date, town, venue, media}: any) => ({
      title,
      subtitle: [date ? String(date).slice(0, 10) : '', venue, town].filter(Boolean).join(' · '),
      media,
    }),
  },
})

export const recording = defineType({
  name: 'recording',
  title: 'Recording',
  type: 'document',
  fields: [
    ...withTranslations(defineField({name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required()})),
    defineField({name: 'key', title: 'Link key', type: 'string', description: 'Part of the address: /music/<key>/', validation: slugRule}),
    defineField({name: 'kind', title: 'Kind', type: 'string', initialValue: 'single', options: {list: [
      {title: 'Single', value: 'single'}, {title: 'EP', value: 'ep'}, {title: 'Album', value: 'album'}, {title: 'Live recording', value: 'live'},
    ], layout: 'radio'}}),
    defineField({name: 'releaseDate', title: 'Release date', type: 'date'}),
    defineField({name: 'label', title: 'Label', type: 'string'}),
    defineField({name: 'upc', title: 'UPC / EAN', type: 'string'}),
    defineField({name: 'cover', title: 'Cover', type: 'image'}),
    defineField({
      name: 'tracks',
      title: 'Tracks',
      type: 'array',
      of: [{type: 'object', name: 'track', fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'duration', title: 'Duration (mm:ss)', type: 'string'}),
        defineField({name: 'isrc', title: 'ISRC', type: 'string'}),
        defineField({name: 'composer', title: 'Composer', type: 'string'}),
        defineField({name: 'lyricist', title: 'Lyricist', type: 'string'}),
      ], preview: {select: {title: 'title', subtitle: 'composer'}}}],
    }),
    defineField({
      name: 'credits',
      title: 'Credits',
      type: 'array',
      of: [{type: 'object', name: 'credit', fields: [
        defineField({name: 'name', title: 'Name', type: 'string'}),
        defineField({name: 'role', title: 'Role', type: 'string'}),
      ], preview: {select: {title: 'name', subtitle: 'role'}}}],
    }),
    defineField({name: 'streamingLinks', title: 'Streaming links', type: 'array', of: [{type: 'url'}], description: 'Spotify, Apple Music, YouTube, Bandcamp...'}),
    defineField({name: 'previewUrl', title: 'Audio preview (link)', type: 'url', description: 'MP3/M4A on the site (sites/<site>/public/...-Audio), not in Sanity.'}),
    ...withTranslations(defineField({name: 'description', title: 'Short description', type: 'text', rows: 4})),
    defineField({name: 'isOffline', title: 'Offline (not on the website)', type: 'boolean', initialValue: false}),
  ],
  orderings: [{title: 'Release, newest first', name: 'releaseDesc', by: [{field: 'releaseDate', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'releaseDate', media: 'cover'}},
})

// Finds of the weekly collector (press, concerts, opportunities). The website never reads this type.
export const lead = defineType({
  name: 'lead',
  title: 'Collector inbox',
  type: 'document',
  fields: [
    defineField({name: 'kind', title: 'Kind', type: 'string', options: {list: [
      {title: 'Press', value: 'press'}, {title: 'Concert listing', value: 'concert'}, {title: 'Opportunity', value: 'opportunity'},
    ], layout: 'radio'}}),
    defineField({name: 'title', title: 'Title', type: 'string'}),
    defineField({name: 'url', title: 'Source link', type: 'url'}),
    defineField({name: 'foundAt', title: 'Found on', type: 'date'}),
    defineField({name: 'deadline', title: 'Deadline', type: 'date'}),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 3}),
    defineField({name: 'status', title: 'Status', type: 'string', initialValue: 'new', options: {list: [
      {title: 'New', value: 'new'}, {title: 'Accepted', value: 'accepted'}, {title: 'Ignored', value: 'ignored'},
    ], layout: 'radio'}}),
  ],
  orderings: [{title: 'Found, newest first', name: 'foundDesc', by: [{field: 'foundAt', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'kind'}},
})
