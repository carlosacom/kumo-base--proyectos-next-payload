import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function BlogPage() {
  const payload = await getPayload({ config })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    depth: 0,
    sort: '-publishedAt',
  })

  return (
    <div className="max-w-[800px] mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>

      {posts.length === 0 && (
        <p className="text-gray-400 italic">Aun no hay publicaciones. Vuelve pronto.</p>
      )}

      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article key={post.id} className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold mb-2">
              <Link href={`/blog/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            {post.excerpt && <p className="text-sm text-gray-500 mb-2">{post.excerpt}</p>}
            {post.publishedAt && (
              <time className="text-xs text-gray-400">
                {new Date(post.publishedAt).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
