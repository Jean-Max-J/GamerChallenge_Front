import LoadingBar from './loadingBar';

type QueryStatusDisplayProps = {
  isLoading: boolean;
  error: Error | null;
};

export default function QueryStatusDisplay({ isLoading, error }: QueryStatusDisplayProps) {
  if (isLoading) {
    return (
      <div className="m-auto">
        <LoadingBar />
      </div>
    );
  }

  if (error) {
    return <div className="text-center animate-glow text-4xl">Error: {error.message}</div>;
  }

  return null;
}
