import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import { POSTS } from '../content/blog';
import { formatDate } from '../lib/videos';
import NotFound from './NotFound';
import { asset } from '../lib/asset';

export function Blog() {
  const { t, i18n } = useTranslation();
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHead title={t('blog.title')} sub={t('blog.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        {posts.length === 0 ? <p className="state">{t('blog.none')}</p> : (
          <div className="grid posts">
            {posts.map((p) => (
              <Link key={p.slug} className="post" to={`/blog/${p.slug}`}>
                {p.image && <div className="thumb"><img src={asset(p.image)} alt="" loading="lazy" /></div>}
                <p className="date">{formatDate(p.date, i18n.language)}</p>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  return (
    <>
      <PageHead title={post.title} kicker={formatDate(post.date, i18n.language)}>
        <Link className="back" to="/blog">{t('common.backTo', { page: t('blog.title') })}</Link>
      </PageHead>
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <article className="prose">{post.body.map((para, i) => <p key={i}>{para}</p>)}</article>
      </section>
    </>
  );
}
