export function Skeleton({ label, rows = 4 }: { label: string; rows?: number }) {
  return <div className="skeleton" role="status">
    <span className="sr-only">{label}</span>
    <div aria-hidden="true" className="skeleton-lines">
      {Array.from({ length: rows }, (_, index) => <span key={index} />)}
    </div>
  </div>;
}

export function WorkspaceSkeleton({ label = 'Loading school workspace' }: { label?: string }) {
  return <div className="workspace-skeleton">
    <div className="panel"><Skeleton label={label} rows={2} /></div>
    <div className="skeleton-columns" aria-hidden="true">
      <div className="panel"><Skeleton label="" rows={5} /></div>
      <div className="panel"><Skeleton label="" rows={4} /></div>
    </div>
  </div>;
}
