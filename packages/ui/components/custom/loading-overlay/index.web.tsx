export const LoadingOverlay = () => (
  <div className="absolute inset-0 z-50 flex items-center justify-center bg-gray-200/50">
    <div className="flex flex-col items-center gap-3">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-gray-900" />
      <span className="text-sm font-medium text-gray-900">Загрузка...</span>
    </div>
  </div>
);
