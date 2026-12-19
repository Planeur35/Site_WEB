import { defineArrayMember, defineField, defineType } from 'sanity';
import { localizedBlocks, localizedString, localizedText } from './fields';

/** "Histoire de l’association", magazine format: a single document. */
export default defineType({
  name: 'clubHistory',
  title: 'Histoire de l’association',
  type: 'document',
  description:
    'Page « Histoire de l’association », accessible depuis le menu sandwich. Elle reste invisible (menu, pied de page, plan du site, adresse) tant que ce document ne contient ni introduction, ni article, ni anecdote.',
  fields: [
    localizedString({ name: 'title', title: 'Titre' }),
    localizedText({ name: 'intro', title: 'Introduction', rows: 4, max: 400 }),
    localizedBlocks({
      name: 'body',
      title: 'Article',
      description: 'Insérez des photos dans le texte, avec une légende si besoin.',
    }),
    defineField({
      name: 'anecdotes',
      title: 'Encarts d’anecdotes',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            localizedString({ name: 'title', title: 'Titre', required: true }),
            localizedText({ name: 'text', title: 'Texte', rows: 4, required: true }),
          ],
          preview: { select: { title: 'title.fr' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Histoire de l’association' }) },
});
