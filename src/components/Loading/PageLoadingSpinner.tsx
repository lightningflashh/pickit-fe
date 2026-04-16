interface PageLoadingSpinnerProps {
  caption?: string
}

const PageLoadingSpinner = ({ caption = 'Loading...' }: PageLoadingSpinnerProps) => {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center'>
      <span className='h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900' />
      <p className='text-sm text-gray-600'>{caption}</p>
    </main>
  )
}

export default PageLoadingSpinner
