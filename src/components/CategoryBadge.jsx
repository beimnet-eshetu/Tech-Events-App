export default function CategoryBadge({ category }) {
  const modifier = category.toLowerCase().replace(/\s+/g, '-');
  return <span className={`badge badge-${modifier}`}>{category}</span>;
}
