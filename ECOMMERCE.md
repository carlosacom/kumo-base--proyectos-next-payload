# Modulo E-commerce — Plan de Implementacion

## Proposito

Documentacion para extender este proyecto base con funcionalidad de e-commerce.
Este modulo es **independiente** del codigo base de landing pages. Se puede
agregar o ignorar segun el proyecto sin afectar el funcionamiento existente.

---

## Requisitos previos

| Recurso                 | Detalle                                    |
| ----------------------- | ------------------------------------------ |
| Pasarela de pago        | Stripe (recomendado), Mercado Pago, etc.   |
| Webhooks                | Para confirmar pagos y actualizar ordenes  |
| Almacenamiento          | Media collection para imagenes de productos |
| Cuenta de email         | Notificaciones de pedidos al cliente       |

---

## Colecciones Necesarias

### Products

```ts
slug: 'products'
labels: { singular: 'Producto', plural: 'Productos' }
admin: { group: 'E-commerce', useAsTitle: 'name' }
versions: { drafts: true }

fields:
- name         text             required, label: 'Nombre'
- slug         text             unique, autogenerado
- description  richText         label: 'Descripcion'
- price        number           required, label: 'Precio', min: 0
- comparePrice number           label: 'Precio anterior' (para mostrar descuento)
- images       array            label: 'Imagenes'
  └ image      upload -> media  required
- category     relationship -> product-categories  hasMany: false
- tags         relationship -> product-tags        hasMany: true  (opcional)
- variants     array            label: 'Variantes'
  └ name       text             required (Ej: "Talla M", "Color Rojo")
  └ price      number           opcional (si difiere del precio base)
  └ stock      number           required, min: 0
- status       select           draft | published | archived, default: draft
- meta         group            SEO (reutilizar fields/seo.ts)

access: read: publicRead, create/update/delete: adminOnly
```

### Product Categories

```ts
slug: 'product-categories'
labels: { singular: 'Categoria de producto', plural: 'Categorias de productos' }
admin: { group: 'E-commerce', useAsTitle: 'name' }

fields:
- name    text   required
- slug    text   unique, autogenerado
- image   upload -> media   opcional (imagen de la categoria)

access: read: publicRead, create/update: adminOnly
```

### Orders

```ts
slug: 'orders'
labels: { singular: 'Pedido', plural: 'Pedidos' }
admin: { group: 'E-commerce', useAsTitle: 'orderNumber' }

fields:
- orderNumber  text             unique, autogenerado (ej: "ORD-00001")
- customer     group
  └ name       text             required
  └ email      email            required
  └ phone      text             opcional
- items        array            required
  └ product    relationship -> products   required
  └ variant    text             opcional (nombre de la variante seleccionada)
  └ quantity   number           required, min: 1
  └ price      number           required (precio en el momento de la compra)
- subtotal     number           required
- shipping     number           default: 0
- tax          number           default: 0
- total        number           required
- status       select
  ├ pending        (pendiente de pago)
  ├ confirmed      (pago recibido)
  ├ processing     (en preparacion)
  ├ shipped        (enviado)
  ├ delivered      (entregado)
  └ cancelled      (cancelado)
- paymentInfo  group
  └ method     select           stripe | transfer | cash | mercadopago
  └ id         text             ID de transaccion en la pasarela
  └ status     text             estado devuelto por la pasarela
- notes        textarea         Notas internas del admin
- createdAt    date             auto

access: read/admin: adminOnly, read/client: por email, create: public (durante checkout)
```

### Customers (opcional)

Si se necesita tener clientes registrados con historial:

```ts
slug: 'customers'
labels: { singular: 'Cliente', plural: 'Clientes' }
admin: { group: 'E-commerce', useAsTitle: 'email' }
auth:  true  (login propio para clientes)

fields:
- name       text     required
- phone      text
- addresses  array
  └ street   text
  └ city     text
  └ state    text
  └ zip      text
  └ country  text     default: 'PE'

access: read/update: propio cliente o admin
```

---

## Integracion con Pasarela de Pago

### Stripe (recomendado)

```bash
pnpm add stripe @payloadcms/plugin-stripe
```

Flujo tipico:

1. Frontend envia datos del carrito a un endpoint propio
2. Endpoint crea un `PaymentIntent` en Stripe con el total
3. Stripe devuelve `clientSecret` al frontend
4. Frontend completa el pago con Stripe Elements
5. Webhook de Stripe confirma el pago y actualiza la Order a `confirmed`
6. Se envia email de confirmacion al cliente

### Estructura de webhook

```ts
// src/app/api/stripe/webhook/route.ts
import { stripe } from '@/lib/stripe'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature')
  const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET)

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const payload = await getPayload({ config })
    await payload.update({
      collection: 'orders',
      where: { paymentId: { equals: session.id } },
      data: { status: 'confirmed' },
    })
  }

  return Response.json({ received: true })
}
```

---

## Variables de Entorno Adicionales

| Variable                 | Descripcion                          |
| ------------------------ | ------------------------------------ |
| STRIPE_SECRET_KEY        | Clave secreta de Stripe              |
| STRIPE_WEBHOOK_SECRET    | Firma de webhook de Stripe           |
| NEXT_PUBLIC_STRIPE_KEY   | Clave publica de Stripe (frontend)   |
| SHOP_EMAIL               | Email para notificaciones de pedidos |

---

## Como Activar el Modulo

1. Copiar las definiciones de colecciones a `src/collections/`
2. Agregarlas al array `collections` en `payload.config.ts`
3. Ejecutar `pnpm payload migrate` para crear las tablas en la BD
4. Instalar dependencias de la pasarela de pago
5. Configurar webhooks en la pasarela
6. Crear los endpoints necesarios (checkout, webhook)
7. Regenerar tipos: `pnpm generate:types`

## Notas Importantes

- **Sin dependencias**: El codigo base de landing pages NO depende de estas colecciones
- **Todo editable desde admin**: Productos, categorias, pedidos, precios — todo se gestiona desde el panel de Payload
- **Separable**: Si un proyecto solo necesita landing pages, simplemente no se agregan estas colecciones
- **Sin cambios al frontend**: Los componentes de landing pages (Hero, CTA, etc.) funcionan igual con o sin e-commerce
