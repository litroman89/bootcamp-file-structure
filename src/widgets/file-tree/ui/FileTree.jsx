import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { Node } from '../../../entities/node';
import { fetchFileSystemData, CACHE_TIME } from '../api/fetchFileSystemData';

import './FileTree.css';

export function FileTree() {
  const location = useLocation();
  // Decode URI components to handle spaces in URLs properly (e.g., Infinity%20War -> Infinity War)
  const pathSegments = location.pathname.split('/').filter(Boolean).map(decodeURIComponent);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['fileSystem'],
    queryFn: fetchFileSystemData,
    staleTime: CACHE_TIME, // Указываем React Query, что данные свежие 15 минут
  });

  if (isLoading) return <div className="loading">Loading...</div>;
  if (isError) return <div className="error">Error: {error.message}</div>;
  if (!data) return null;

  return (
    <div className="file-tree">
      {Object.entries(data).map(([name, nodeData]) => (
        <Node
          key={name}
          depth={0}
          pathSegments={pathSegments}
          data={nodeData}
          name={name}
        />
      ))}
    </div>
  );
}
