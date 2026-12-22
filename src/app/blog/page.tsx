import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import { ContactSection } from '@/components/site/sections';
import '@/styles/site.css';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Practical guides on SEO, branding, web development, and digital marketing for startups and growing businesses.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog | Real Growth Agency',
    description:
      'Practical guides on SEO, branding, web development, and digital marketing for startups and growing businesses.',
    url: 'https://www.realgrowthagency.com/blog',
    siteName: 'Real Growth Agency',
    type: 'website',
    images: ['/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Real Growth Agency',
    description:
      'Practical guides on SEO, branding, web development, and digital marketing for startups and growing businesses.',
    images: ['/twitter-image'],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="rg">
      <a href="#main" className="rg-skip">
        Skip to main content
      </a>
      <SiteNav />
      <main id="main">
        <section className="rg-hero">
          <div className="rg-wrap">
            <p className="rg-eyebrow">Blog</p>
            <h1 className="rg-h1">Guides for growing your business online</h1>
            <p className="rg-lead">
              Plain-English tips on websites, SEO, AI search and branding, from
              the team that builds them every day.
            </p>
          </div>
        </section>

        <section className="rg-section">
          <div className="rg-wrap">
            {posts.length === 0 ? (
              <p className="rg-more">No posts yet. Check back soon.</p>
            ) : (
              <div className="rg-posts">
                {posts.map((post) => (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="rg-post-card"
                    key={post.slug}
                  >
                    <div className="rg-post-meta">
                      <span>{post.category}</span>
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <span className="rg-tile__more">Read the guide</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <ContactSection returnPath="/blog#contact" />
      </main>
      <SiteFooter />
    </div>
  );
}
