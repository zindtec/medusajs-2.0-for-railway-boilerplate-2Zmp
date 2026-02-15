const SkeletonProductPreview = () => {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] w-full bg-alabaster-grey-2 bg-ui-bg-subtle mb-4" />
      <div className="text-center">
        <div className="w-3/4 h-4 bg-ui-bg-subtle mx-auto mb-1" />
        <div className="w-1/4 h-4 bg-ui-bg-subtle mx-auto" />
      </div>
    </div>
  )
}

export default SkeletonProductPreview
