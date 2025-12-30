interface Props {
  progress: number;
}

export default function ProgressBar({ progress }: Props) {
  return (
    <div className='w-full bg-gray-300 rounded-full h-4 mt-4'>
      <div
        className='bg-[#EB0A1E] h-4 rounded-full transition-all'
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}