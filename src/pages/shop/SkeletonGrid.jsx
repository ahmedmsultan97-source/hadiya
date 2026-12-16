// كروت هيكلية بتظهر لحظة تحميل المنتجات أو تغيير الفلتر
export default function SkeletonGrid() {
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card bg-base-100 p-6 shadow-md">
          <div className="skeleton h-48 w-full rounded-2xl" />
          <div className="skeleton mt-4 h-6 w-3/4 rounded-full" />
          <div className="skeleton mt-3 h-4 w-full rounded-full" />
          <div className="skeleton mt-2 h-4 w-2/3 rounded-full" />
          <div className="mt-5 flex items-center justify-between border-t border-beige-dark pt-4">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-10 w-32 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
}
