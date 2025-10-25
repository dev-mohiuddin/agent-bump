// ReactQuillEditor.jsx

import React, { useEffect, useRef } from 'react';
import Quill from 'quill';

// --- STEP 1: Import the new modules ---
import { ImageActions } from '@xeger/quill-image-actions';
import { ImageFormats } from '@xeger/quill-image-formats';

// --- STEP 2: Register the new modules with Quill ---
Quill.register('modules/imageActions', ImageActions);
Quill.register('modules/imageFormats', ImageFormats);

// Toolbar configuration remains the same
const toolbarOptions = {
  container: [
    [{ 'font': [] }, { 'size': ['small', false, 'large', 'huge'] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'color': [] }, { 'background': [] }],
    [{ 'script': 'sub' }, { 'script': 'super' }],
    [{ 'header': 1 }, { 'header': 2 }, 'blockquote', 'code-block'],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
    [{ 'align': [] }],
    ['link', 'image', 'video'],
    ['clean']
  ],
};

const ReactQuillEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);
  const quillInstanceRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && !quillInstanceRef.current) {
      const quill = new Quill(editorRef.current, {
        modules: {
          toolbar: toolbarOptions,
          // --- STEP 3: Configure the new modules here ---
          // This replaces the old `blotFormatter: {}`
          imageActions: {},
          imageFormats: {},
        },
        placeholder: 'Compose an epic...',
        theme: 'snow',
      });
      
      quillInstanceRef.current = quill;

      quill.on('text-change', (delta, oldDelta, source) => {
        if (source === 'user') {
          onChange(quill.root.innerHTML);
        }
      });
    }

    return () => {
      if (quillInstanceRef.current) {
        quillInstanceRef.current.off('text-change');
        quillInstanceRef.current = null;
      }
    };
  }, []); // Empty dependency array is correct

  useEffect(() => {
    const quill = quillInstanceRef.current;
    if (quill && value !== quill.root.innerHTML) {
      const selection = quill.getSelection();
      quill.root.innerHTML = value;
      if (selection && quill.hasFocus()) {
        quill.setSelection(selection.index, selection.length);
      }
    }
  }, [value]);

  return <div ref={editorRef} style={{ minHeight: '500px' }} />;
};

export default ReactQuillEditor;