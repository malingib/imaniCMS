import React from 'react';

export const SkeletonLoader = ({ count = 1 }: { count?: number }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="h-12 bg-slate-200 rounded-lg" />
        </div>
      ))}
    </div>
  );
};

export const TableSkeletonLoader = ({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <tbody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <tr key={rowIdx} className="border-b border-slate-200">
              {Array.from({ length: columns }).map((_, colIdx) => (
                <td key={colIdx} className="px-4 py-3">
                  <div className="h-4 bg-slate-200 rounded animate-pulse" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const CardSkeletonLoader = ({ count = 3 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
          <div className="h-6 bg-slate-200 rounded mb-4 w-3/4" />
          <div className="space-y-3">
            <div className="h-4 bg-slate-200 rounded" />
            <div className="h-4 bg-slate-200 rounded w-5/6" />
          </div>
          <div className="h-8 bg-slate-200 rounded mt-4" />
        </div>
      ))}
    </div>
  );
};

export const DashboardCardSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="h-4 bg-slate-200 rounded w-1/3 mb-4" />
      <div className="h-8 bg-slate-300 rounded w-1/2 mb-4" />
      <div className="h-3 bg-slate-200 rounded w-2/3" />
    </div>
  );
};

export const FormFieldSkeleton = () => {
  return (
    <div className="space-y-2 animate-pulse">
      <div className="h-4 bg-slate-200 rounded w-1/4" />
      <div className="h-10 bg-slate-200 rounded" />
    </div>
  );
};

export const ChartSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow p-6 animate-pulse">
      <div className="h-6 bg-slate-200 rounded w-1/3 mb-6" />
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-8 bg-slate-300 rounded" style={{ width: `${Math.random() * 60 + 30}%` }} />
            <div className="h-4 bg-slate-200 rounded w-1/6" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
