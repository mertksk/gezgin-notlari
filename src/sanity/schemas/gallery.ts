import { defineField, defineType } from "sanity";

export default defineType({
  name: "gallery",
  title: "Galeri",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Açıklama",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "date",
      title: "Tarih",
      type: "date",
    }),
    defineField({
      name: "coverImage",
      title: "Kapak Görseli",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "location",
      title: "Konum",
      type: "string",
    }),
    defineField({
      name: "photos",
      title: "Fotoğraflar",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "image",
              title: "Fotoğraf",
              type: "image",
              options: { hotspot: true },
            },
            {
              name: "caption",
              title: "Açıklama",
              type: "string",
            },
          ],
          preview: {
            select: {
              title: "caption",
              media: "image",
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "coverImage",
      photoCount: "photos",
    },
    prepare({ title, media, photoCount }) {
      return {
        title,
        subtitle: `${photoCount?.length || 0} fotoğraf`,
        media,
      };
    },
  },
});
