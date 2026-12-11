import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { postsApi } from '../../api/endpoints'
import type { Post } from '../../types'

export function PostDetailPage() {
  const { id } = useParams()

  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setError('Post id is missing')
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    postsApi
      .getById(id)
      .then((data) => setPost(data))
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load post'))
      .finally(() => setIsLoading(false))
  }, [id])

  if (isLoading) {
    return <p>Loading post...</p>
  }

  if (error) {
    return (
      <div className="post-detail">
        <p className="error">{error}</p>
        <Link to="/">← Back to posts</Link>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="post-detail">
        <p>Post not found</p>
        <Link to="/">← Back to posts</Link>
      </div>
    )
  }

  return (
    <article className="post-detail">
      <h1>{post.title}</h1>

      <p className="post-meta">
        By {post.author?.username ?? 'Unknown'} ·{' '}
        {new Date(post.createdAt).toLocaleDateString()} · {post.views} views
      </p>

      <div className="post-content">{post.content ?? ''}</div>

      <Link to="/">← Back to posts</Link>
    </article>
  )
}