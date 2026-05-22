import type { Field } from 'payload'

export const seoField: Field = {
  name: 'meta',
  type: 'group',
  label: 'SEO',
  admin: {
    position: 'sidebar',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta Title',
      maxLength: 70,
      admin: {
        placeholder: 'Titulo para SEO (max 70 caracteres)',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta Description',
      maxLength: 160,
      admin: {
        placeholder: 'Descripcion para SEO (max 160 caracteres)',
      },
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Imagen OG',
      relationTo: 'media',
      admin: {
        description: 'Imagen que se muestra al compartir en redes sociales',
      },
    },
  ],
}
