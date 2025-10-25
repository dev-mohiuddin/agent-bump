// ReactQuillEditor.jsx

import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import QuillBlotFormatter from 'quill-blot-formatter';

// --- Your Custom Image Blot (This part is correct and remains unchanged) ---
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
      if (value) {
        this.domNode.setAttribute('style', value);
      } else {
        this.domNode.removeAttribute('style');
      }
    } else if (name === 'class') {
      if (value) {
        this.domNode.setAttribute('class', value);
      } else {
        this.domNode.removeAttribute('class');
      }
    } else {
      super.format(name, value);
    }
  }
}

Quill.register(CustomImage, true);
Quill.register('modules/blotFormatter', QuillBlotFormatter);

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

  // --- HOOK 1: INITIALIZATION ---
  // This hook runs only once on component mount to create the editor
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

      // The 'text-change' event listener to propagate changes up to the parent
      quill.on('text-change', (delta, oldDelta, source) => {
        if (source === 'user') {
          // Pass the new HTML content to the parent's handler
          onChange(quill.root.innerHTML);
        }
      });
    }

    // Optional: Cleanup function to prevent memory leaks
    return () => {
      if (quillInstanceRef.current) {
        quillInstanceRef.current.off('text-change');
        quillInstanceRef.current = null;
      }
    };
  }, [onChange]); // Depend on onChange in case it changes, though it's unlikely. Empty array [] is also fine.

  // --- HOOK 2: SYNCHRONIZATION ---
  // This hook runs whenever the `value` prop changes from the parent
  useEffect(() => {
    const quill = quillInstanceRef.current;
    if (quill) {
      // Get the current content of the editor
      const editorContent = quill.root.innerHTML;

      // Check if the parent's `value` is different from the editor's current content
      // This check is crucial to prevent infinite loops and unnecessary re-renders/cursor jumps.
      if (value !== editorContent) {
        // Keep track of the user's selection (cursor position)
        const selection = quill.getSelection();
        
        // Update the editor's content with the new value from the parent
        quill.root.innerHTML = value;
        
        // Restore the cursor position if it existed
        if (selection && quill.hasFocus()) {
           quill.setSelection(selection.index, selection.length);
        }
      }
    }
  }, [value]); // This hook MUST depend on `value`

  return <div ref={editorRef} style={{ minHeight: '500px' }} />;
};

export default ReactQuillEditor;