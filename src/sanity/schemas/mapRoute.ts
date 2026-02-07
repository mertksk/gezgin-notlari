import { defineField, defineType } from "sanity";

export default defineType({
  name: "mapRoute",
  title: "Harita Rotası",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Rota Adı",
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
      name: "color",
      title: "Renk",
      type: "string",
      description: "HEX renk kodu (ör: #e63946)",
    }),
    defineField({
      name: "stops",
      title: "Duraklar",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Durak Adı",
              type: "string",
            },
            {
              name: "coordinates",
              title: "Koordinatlar",
              type: "object",
              fields: [
                { name: "lat", title: "Enlem", type: "number" },
                { name: "lng", title: "Boylam", type: "number" },
              ],
            },
            {
              name: "day",
              title: "Gün",
              type: "number",
            },
            {
              name: "description",
              title: "Açıklama",
              type: "text",
              rows: 2,
            },
            {
              name: "relatedPost",
              title: "İlgili Yazı",
              type: "reference",
              to: [{ type: "post" }],
            },
            {
              name: "thumbnail",
              title: "Küçük Görsel",
              type: "image",
              options: { hotspot: true },
            },
          ],
          preview: {
            select: {
              title: "name",
              subtitle: "day",
              media: "thumbnail",
            },
            prepare({ title, subtitle, media }) {
              return {
                title,
                subtitle: subtitle ? `Gün ${subtitle}` : "",
                media,
              };
            },
          },
        },
      ],
    }),
  ],
});
