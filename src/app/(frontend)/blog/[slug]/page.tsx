import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    depth: 1,
  })

  const post = docs[0]
  if (!post) notFound()

  return (
    <article className="max-w-[750px] mx-auto px-6 py-12">
      <Link
        href="/blog"
        className="inline-block text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
      >
        &larr; Volver al blog
      </Link>

      <h1 className="text-3xl font-bold mb-3">{post.title}</h1>

      {post.publishedAt && (
        <time className="block text-xs text-gray-400 mb-4">
          {new Date(post.publishedAt).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
      )}

      {post.excerpt && (
        <p className="text-base text-gray-600 mb-6 leading-relaxed">{post.excerpt}</p>
      )}

      {post.content && (
        <div className="text-gray-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:ml-6 [&_ol]:mb-4 [&_ol]:ml-6 [&_li]:mb-1">
          {renderRichText(post.content)}
        </div>
      )}
    </article>
  )
}

function renderRichText(data: any): React.ReactNode {
  if (!data?.root?.children) return null

  return data.root.children.map((child: any, i: number) => {
    const text = child.children?.map((c: any) => c.text).join('') || ''

    if (child.type === 'heading') {
      return React.createElement(child.tag || 'h2', { key: i }, text)
    }

    if (child.type === 'list') {
      const items = child.children?.map((item: any, j: number) => (
        <li key={j}>{item.children?.map((c: any) => c.text).join('')}</li>
      ))
      if (child.listType === 'ordered') return <ol key={i}>{items}</ol>
      return <ul key={i}>{items}</ul>
    }

    return <p key={i}>{text}</p>
  })
}
