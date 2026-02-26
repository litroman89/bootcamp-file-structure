import { FileTree } from '../../../widgets/file-tree';
import './HomePage.css';

export function HomePage() {
  return (
    <div className="home-page">
      <h1>File Structure Explorer</h1>
      <FileTree />
    </div>
  );
}
