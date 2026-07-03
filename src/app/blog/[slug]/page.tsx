'use client';

import React, { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, User, Clock, Share2, MessageSquare } from 'lucide-react';
import { blogPosts } from '../page';

interface BlogPostDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function BlogPostDetail({ params }: BlogPostDetailProps) {
  const { slug } = use(params);
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
        <h2 className="font-serif text-3xl font-bold text-coffee-espresso mb-4">
          Article Not Found
        </h2>
        <p className="text-coffee-espresso/60 mb-6 font-light max-w-sm">
          The blog article you are looking for might have been moved or renamed.
        </p>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 bg-coffee-espresso text-white py-3 px-6 rounded-full text-xs tracking-wider uppercase font-semibold hover:bg-amber-gold hover:text-coffee-espresso transition-colors duration-300 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="py-16 min-h-screen">
      {/* Article Header & Featured Image */}
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-coffee-espresso/60 hover:text-amber-gold transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>

        {/* Title */}
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-coffee-espresso leading-tight mb-6">
          {post.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 border-y border-wood-medium/20 py-4 mb-8 text-xs text-coffee-espresso/60 font-light">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-amber-gold" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <User className="w-4 h-4 text-amber-gold" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-gold" />
            5 min read
          </span>
        </div>

        {/* Featured Image (Aspect ratio precalculated to prevent CLS) */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-md border border-wood-medium/10 mb-12 bg-wood-light">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="max-w-2xl mx-auto prose prose-amber text-coffee-espresso/90 font-light text-sm md:text-base leading-relaxed space-y-6">
          <p className="font-serif italic text-coffee-espresso/70 text-lg border-l-4 border-amber-gold pl-4 py-1 mb-8">
            {post.excerpt}
          </p>

          <p>{post.content}</p>

          <h3 className="font-serif text-xl md:text-2xl font-bold text-coffee-espresso pt-4">
            Specialty Brewing Standards
          </h3>
          <p>
            When enjoying coffee at Truce, every single variable is measured. We scale our yields, control pressure curves, and monitor temperature down to the decimal. We recommend starting with our light roasts as a V60 pour over to experience the clean, fruity acidity, or our signature espresso concoctions like the Charcoal Latte for a richer milk profile.
          </p>

          <p>
            Whether you are a local resident in Krabi or a traveler visiting Ao Nang Beach, taking a pause from your travels to sit down at Truce Coffee Bar will remind you of the slower, sweeter rhythms of life.
          </p>

          {/* Social Share & Interaction */}
          <div className="flex items-center justify-between border-t border-wood-medium/20 pt-8 mt-12">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-coffee-espresso/60 tracking-wider uppercase">
                Share:
              </span>
              <button
                onClick={() => alert('Link copied to clipboard!')}
                className="inline-flex items-center gap-1 text-xs text-amber-gold hover:text-coffee-espresso transition-colors font-medium"
              >
                <Share2 className="w-4 h-4" /> Copy Link
              </button>
            </div>

            <button
              onClick={() => alert('Comments system mock')}
              className="inline-flex items-center gap-1.5 text-xs text-coffee-espresso/60 hover:text-amber-gold transition-colors font-medium"
            >
              <MessageSquare className="w-4 h-4" /> Write Comment
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
