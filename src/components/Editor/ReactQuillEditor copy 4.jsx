// ReactQuillEditor.jsx

import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import QuillBlotFormatter from 'quill-blot-formatter';

// --- Custom Image Blot (Unchanged, this part is correct) ---
const Image = Quill.import('formats/image');
class CustomImage extends Image {
  static formats(domNode) {
    const formats = super.formats(domNode);
    if (domNode.hasAttribute('style')) {
      formats.style = domNode.getAttribute('style');
    }
    if (domNode.hasAttribute('class')) {
      formats.class = domNode.getAttribute('class');
    }
    return formats;
  }
  format(name, value) {
    if (name === 'style') {
      if (value) { this.domNode.setAttribute('style', value); } 
      else { this.domNode.removeAttribute('style'); }
    } else if (name === 'class') {
      if (value) { this.domNode.setAttribute('class', value); }
      else { this.domNode.removeAttribute('class'); }
    } else {
      super.format(name, value);
    }
  }
}
Quill.register(CustomImage, true);
Quill.register('modules/blotFormatter', QuillBlotFormatter);

// --- Toolbar Configuration (Unchanged) ---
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

// --- THE DEFINITIVE REACT COMPONENT ---
const ReactQuillEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);
  const quillInstanceRef = useRef(null);

  // --- HOOK 1: INITIALIZATION ---
  // This hook creates the editor instance. It runs ONLY ONCE on mount.
  // The dependency array is empty [] to ensure it doesn't re-run.
  useEffect(() => {
    if (editorRef.current && !quillInstanceRef.current) {
      const quill = new Quill(editorRef.current, {
        modules: {
          toolbar: toolbarOptions,
          blotFormatter: {}
        },
        placeholder: 'Compose an epic...',
        theme: 'snow',
      });
      
      quillInstanceRef.current = quill;

      // The listener needs to be set up only once.
      quill.on('text-change', (delta, oldDelta, source) => {
        if (source === 'user') {
          onChange(quill.root.innerHTML);
        }
      });
    }

    // Cleanup function will be called on component unmount
    return () => {
      if (quillInstanceRef.current) {
        quillInstanceRef.current.off('text-change');
        quillInstanceRef.current = null;
      }
    };
  }, []); // <-- CRITICAL: Empty array ensures this runs only once.

  // --- HOOK 2: SYNCHRONIZATION ---
  // This hook syncs the editor's content with the `value` prop.
  // It runs whenever `value` changes (e.g., when data is loaded).
  useEffect(() => {
    const quill = quillInstanceRef.current;
    
    // Ensure the editor is initialized and the content is different
    if (quill && value !== quill.root.innerHTML) {
      const selection = quill.getSelection();
      quill.root.innerHTML = value;
      // Restore the user's cursor position after updating the content
      if (selection && quill.hasFocus()) {
        quill.setSelection(selection.index, selection.length);
      }
    }
  }, [value]); // <-- This hook correctly depends on `value`.

  return <div ref={editorRef} style={{ minHeight: '500px' }} />;
};

export default ReactQuillEditor;