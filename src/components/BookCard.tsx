import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Book } from '../content/books';
import { ArrowRight } from './Icons';
import { asset } from '../lib/asset';

export default function BookCard({ book }: { book: Book }) {
  const { t } = useTranslation();
  return (
    <Link className="book" to={`/books/${book.slug}`}>
      <div className="cover">
        <img src={asset(book.cover)} alt={t('common.coverOf', { title: book.title })} loading="lazy" />
        <span className="free">{t('common.free')}</span>
      </div>
      <h3>{book.title}</h3>
      <p>{book.by}</p>
      <span className="read">{t('common.readOnline')} <ArrowRight /></span>
    </Link>
  );
}
