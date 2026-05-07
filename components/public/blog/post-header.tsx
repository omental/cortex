import { formatPublicDate } from "@/lib/format";

type PostHeaderProps = {
  title: string;
  excerpt?: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
  featuredImage?: string | null;
};

export function PostHeader({ title, excerpt, publishedAt, updatedAt, featuredImage }: PostHeaderProps) {
  const displayDate = publishedAt ?? updatedAt;

  return (
    <header className="space-y-8">
      <div className="space-y-5">
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
          {formatPublicDate(displayDate)}
        </p>
        <div className="space-y-4">
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {excerpt ? (
            <p className="max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
              {excerpt}
            </p>
          ) : null}
        </div>
      </div>

      {featuredImage ? (
        <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-slate-100 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={featuredImage} alt={title} className="h-full w-full object-cover" />
        </div>
      ) : null}
    </header>
  );
}
