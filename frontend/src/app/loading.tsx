import { SchoolBrand } from '@/components/SchoolBrand';
import { WorkspaceSkeleton } from '@/components/Skeleton';

export default function Loading() {
  return <div className="route-loading">
    <header className="school-masthead"><SchoolBrand /></header>
    <main className="content"><WorkspaceSkeleton /></main>
  </div>;
}
