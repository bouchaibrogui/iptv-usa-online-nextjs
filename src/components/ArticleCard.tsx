import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm transition hover:border-brand/50 hover:shadow-md">
      <Link href={`/blog/${article.slug}`} className="block overflow-hidden" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={640} height={360} loading="lazy" className="aspect-video w-full object-cover transition group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-black uppercase tracking-wider text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1.5 font-display text-lg font-black leading-snug text-navy-deep">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-dark">
          Read the guide <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
