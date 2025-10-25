// Editor.jsx

import React, { useCallback } from 'react'; // Make sure useCallback is imported
import ReactQuillEditor from './ReactQuillEditor';
import 'quill/dist/quill.snow.css';
import './editor.css'; 

// Renamed from 'App' for clarity
function Editor({ content, setContent }) {

  // CRITICAL: Memoize the handler function with useCallback.
  // This prevents it from being recreated on every render, making it a stable prop.
  const handleContentChange = useCallback((newContent) => {
    setContent(newContent);
  }, [setContent]); // The setContent function from useState is stable.

  return (
    <div>
      <div className="editor-wrapper">
        <ReactQuillEditor 
          value={content} 
          onChange={handleContentChange} 
        />
      </div>
    </div>
  );
}

export default Editor;