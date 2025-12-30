import type { ErrorType } from '../types/ImageFile';

interface Props {
  error: ErrorType
}

export default function ErrorAlert({ error }: Props) {
  if (!error) return null;
  
  return (
    <div
      key={error.id}
      className='
        fixed top-4 left-1/2 transform -translate-x-1/2
        bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg
        animate-fade-in
      '
    >
      {error.message}
    </div>
  );
}