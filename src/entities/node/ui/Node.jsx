import { Link } from 'react-router-dom';
import { ChevronRight, Folder, File } from 'lucide-react';

import './Node.css';

export function Node({ depth, pathSegments, data, name, parentPath = '' }) {
  const isFolder = data.type === 'folder' || data.children;
  const isOpen = pathSegments[depth] === name;
  const currentPath = parentPath ? `${parentPath}/${name}` : name;

  return (
    <div className="node" style={{ paddingLeft: `${depth * 16}px` }}>
      <div className="node-content">
        {isFolder ? (
          <>
            <Link to={`/${currentPath}`} className="node-link">
              <ChevronRight className={`arrow ${isOpen ? 'open' : ''}`} size={16} />
              <Folder size={16} className="icon-folder" />
              {name}
            </Link>
          </>
        ) : (
          <>
            <span className="spacer" />
            <File size={16} className="icon-file" />
            <span className="node-text">{name}</span>
          </>
        )}
      </div>
      {/* Recursive call for children if folder is open */}
      {isFolder && isOpen && data.children && (
        <div className="node-children">
          {Object.entries(data.children).map(([childName, childData]) => (
            <Node
              key={childName}
              depth={depth + 1}
              pathSegments={pathSegments}
              data={childData}
              name={childName}
              parentPath={currentPath}
            />
          ))}
        </div>
      )}
    </div>
  );
}
