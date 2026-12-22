import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHead from '../components/PageHead';
import BookCard from '../components/BookCard';
import { BOOKS } from '../content/books';
import NotFound from './NotFound';
import { asset } from '../lib/asset';

export function Books() {
  const { t } = useTranslation();
  return (
    <>
      <PageHead title={t('books.title')} sub={t('books.sub')} />
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <div className="book-grid">{BOOKS.map((b) => <BookCard key={b.slug} book={b} />)}</div>
      </section>
    </>
  );
}

/** Book page. The online reader is a later phase; this shows the cover and details. */
export function BookPage() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const book = BOOKS.find((b) => b.slug === slug);
  if (!book) return <NotFound />;
  return (
    <>
      <PageHead title={book.title} sub={book.by}>
        <Link className="back" to="/books">{t('common.backTo', { page: t('books.title') })}</Link>
      </PageHead>
      <section className="wrap" style={{ paddingBottom: 'clamp(48px,7vw,88px)' }}>
        <div className="panel teacher-hero">
          <div className="book" style={{ width: 180 }}>
            <div className="cover"><img src={asset(book.cover)} alt={t('common.coverOf', { title: book.title })} /><span className="free">{t('common.free')}</span></div>
          </div>
          <div className="prose">
            {book.description && <p>{book.description}</p>}
            <p className="kicker">{t('common.comingSoon')}</p>
            <p>{t('books.readerSoon')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
