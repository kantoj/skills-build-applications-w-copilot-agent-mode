import { useEffect, useState, type ReactNode } from 'react';

type Props = {
  title: string;
  description: string;
  path: string;
  loadData: (path: string) => Promise<Record<string, unknown>>;
  dataKey: string;
  emptyText: string;
  renderItem: (item: Record<string, unknown>) => ReactNode;
};

export function CapabilityCard({ title, description, path, loadData, dataKey, emptyText, renderItem }: Props) {
  const [loading, setLoading] = useState(true);
  const [error, setError]  = useState('');
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    loadData(path)
      .then((payload) => {
        if (!active) return;
        const result = payload[dataKey];
        setItems(Array.isArray(result)
          ? result.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
          : []);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [path, loadData, dataKey]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">Unable to load {title.toLowerCase()}: {error}</p>}
        {!loading && !error && items?.length === 0 && <p>{emptyText}</p>}
        {!loading && !error && items && items.length > 0 && (
          <ul className="list-group">
            {items.map((item, index) => <li className="list-group-item" key={index}>{renderItem(item)}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
