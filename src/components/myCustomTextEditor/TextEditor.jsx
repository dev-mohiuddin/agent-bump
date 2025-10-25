import React, { useState, useRef, useEffect } from 'react';
import Toolbar from './Toolbar';
import ImageModal from './ImageModal';
import ImageResizer from './ImageResizer'; // <-- Import the new component

const TextEditor = ({content, setContent}) => {
  // const [content, setContent] = useState('<p>You can click on the image below to resize or align it!</p><p><img src="https://via.placeholder.com/300" alt="placeholder" style="display: block; margin-left: auto; margin-right: auto;"></p><p>Start typing here...</p>');
  const [isImageModalOpen, setImageModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('edit');
  const [selectedImage, setSelectedImage] = useState(null); // <-- State for the selected image element
  const editorRef = useRef(null);

  // --- Function to sync React state with DOM ---
  const updateContentFromDOM = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  // --- Event Listener to detect image clicks ---
  useEffect(() => {
    const editorNode = editorRef.current;
    if (!editorNode) return;

    const handleClick = (event) => {
      if (event.target.tagName === 'IMG') {
        setSelectedImage(event.target);
      } else {
        setSelectedImage(null);
      }
    };

    // We use mousedown because it fires before blur, which can be useful
    editorNode.addEventListener('mousedown', handleClick);

    // Also listen for focus out to deselect image
    const handleFocusOut = (event) => {
        if (!editorNode.contains(event.relatedTarget)) {
            setSelectedImage(null);
        }
    };
    editorNode.addEventListener('focusout', handleFocusOut);


    return () => {
      editorNode.removeEventListener('mousedown', handleClick);
      editorNode.removeEventListener('focusout', handleFocusOut);
    };
  }, [editorRef]);


  const handleInsertImage = (url) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand('insertImage', false, url);
      updateContentFromDOM();
    }
    setImageModalOpen(false);
  };
  
  const toggleViewMode = () => {
    setSelectedImage(null); // Deselect image when switching modes
    setViewMode(prevMode => (prevMode === 'edit' ? 'preview' : 'edit'));
  };

  // The rest of the component remains largely the same...

  return (
    <div className="w-full max-w-4xl mx-auto my-8">
      <div className="flex justify-end mb-4">
        <button onClick={toggleViewMode} className="px-4 py-2 font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors">
          {viewMode === 'edit' ? 'Preview' : 'Edit'}
        </button>
      </div>

      <div className="border border-gray-300 rounded-lg shadow-lg">
        {viewMode === 'edit' ? (
          // Use a relative container for the resizer positioning
          <div className="relative"> 
            <Toolbar editorRef={editorRef} onImageClick={() => setImageModalOpen(true)} />

            <div
              ref={editorRef}
              contentEditable="true"
              onInput={updateContentFromDOM} // Use our sync function
              className="p-6 min-h-[300px] prose max-w-none focus:outline-none"
              suppressContentEditableWarning={true}
              dangerouslySetInnerHTML={{ __html: content }}
            />

            {/* --- Render the ImageResizer when an image is selected --- */}
            {selectedImage && (
              <ImageResizer
                imageElement={selectedImage}
                editorRef={editorRef}
                onUpdate={updateContentFromDOM}
              />
            )}
          </div>
        ) : (
          <div className="p-6 min-h-[300px] prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
        )}
      </div>

      {isImageModalOpen && <ImageModal onClose={() => setImageModalOpen(false)} onInsert={handleInsertImage} />}

      <div className="mt-4 p-4 bg-gray-100 border rounded-md">
        <h3 className="text-lg font-semibold mb-2">Raw HTML Content:</h3>
        <pre className="text-sm whitespace-pre-wrap break-all">
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
};

export default TextEditor;