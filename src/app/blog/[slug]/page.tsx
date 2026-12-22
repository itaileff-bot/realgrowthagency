import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts, getPostBySlug, markdownToHtml } from '@/lib/blog';
import { jsonLd } from '@/lib/site';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import { BookCallButton } from '@/components/site/sections';
import '@/styles/site.css';

// Return 404 for slugs not in generateStaticParams
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.realgrowthagency.com/blog/${slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      siteName: 'Real Growth Agency',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/twitter-image'],
    },
  };
}

function extractFAQs(
  htmlContent: string
): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  // Look for content after an FAQ heading
  const faqSectionMatch = htmlContent.match(
    /<h2[^>]*>.*?FAQ.*?<\/h2>([\s\S]*?)(?=<h2|$)/i
  );
  if (!faqSectionMatch) return faqs;

  const faqHtml = faqSectionMatch[1];
  // Match h3 (questions) followed by p (answers)
  const questionRegex =
    /<h3[^>]*>(.*?)<\/h3>\s*<p>([\s\S]*?)(?=<h3|<h2|$)/gi;
  let match;
  while ((match = questionRegex.exec(faqHtml)) !== null) {
    const question = match[1].replace(/<[^>]+>/g, '').trim();
    const answer = match[2].replace(/<[^>]+>/g, '').trim();
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }
  return faqs;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const htmlContent = await markdownToHtml(post.content);
  const faqs = extractFAQs(htmlContent);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: 'https://www.realgrowthagency.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Real Growth Agency',
      url: 'https://www.realgrowthagency.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.realgrowthagency.com/blog/${slug}`,
    },
  };

  const faqJsonLd =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }}
        />
      )}

      <div className="rg">
        <a href="#main" className="rg-skip">
          Skip to main content
        </a>
        <SiteNav />
        <main id="main">
          <section className="rg-hero rg-hero--left">
            <div className="rg-wrap rg-article">
              <Link href="/blog" className="rg-back">
                Back to the blog
              </Link>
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
              <h1 className="rg-h1" style={{ marginTop: 16 }}>
                {post.title}
              </h1>
              <p className="rg-lead">{post.description}</p>
            </div>
          </section>

          <section className="rg-section">
            <div className="rg-wrap">
              <article
                className="rg-article"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            </div>
          </section>

          <section className="rg-section rg-alt rg-close">
            <div className="rg-wrap">
              <div className="rg-head" style={{ marginBottom: 0 }}>
                <p className="rg-eyebrow">Free 30 minute call</p>
                <h2 className="rg-h2">Want us to build it for you?</h2>
                <p className="rg-lead">
                  Tell us about your business on a free call. We will look at
                  your current site and search visibility first, so you get
                  findings, not questions.
                </p>
                <div className="rg-actions">
                  <BookCallButton />
                </div>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
