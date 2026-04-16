import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center px-4 text-center'>
      <p className='text-sm font-semibold uppercase tracking-widest text-gray-500'>404</p>
      <h1 className='mt-2 text-3xl font-bold text-gray-900'>Page not found</h1>
      <p className='mt-2 max-w-md text-sm text-gray-600'>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to='/'
        className='mt-6 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-black'
      >
        Back to home
      </Link>
    </main>
  )
}

export default NotFound
