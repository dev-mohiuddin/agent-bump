// src/ReactQuillEditor.js

import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import QuillBlotFormatter from 'quill-blot-formatter';

// We only need to register the module once at the top level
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
  // Ref to hold a debounce timer
  const debounceTimerRef = useRef(null);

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

      quill.root.innerHTML = value;
      quillInstanceRef.current = quill;

      // --- Main handler for text changes ---
      quill.on('text-change', (delta, oldDelta, source) => {
        if (source === 'user') {
          const newContent = quill.root.innerHTML;
          onChange(newContent);
        }
      });

      // --- FIX: Use MutationObserver to detect formatting changes ---
      // This observer will watch for attribute changes on child elements (like style on img)
      const observer = new MutationObserver((mutations) => {
        // We use a debounce to avoid firing too rapidly during resize-dragging.
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        
        debounceTimerRef.current = setTimeout(() => {
          const newContent = quill.root.innerHTML;
          // Check if content has actually changed before updating state
          // This check is important to prevent an update loop if an external
          // change caused the mutation.
          if (newContent !== value) {
            onChange(newContent);
          }
        }, 500); // 500ms debounce time
      });

      // Start observing the editor's root element for attribute and child list changes
      observer.observe(quill.root, {
        attributes: true, // Watch for attribute changes (e.g., style, class)
        childList: true,  // Watch for direct children changes
        subtree: true,    // Watch for all descendants
      });

      // --- Cleanup function ---
      // When the component unmounts, disconnect the observer
      return () => {
        observer.disconnect();
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
      };
    }
  }, []); // IMPORTANT: Still run only once

  // Effect to update editor content when `value` prop changes from parent
  useEffect(() => {
    if (quillInstanceRef.current) {
      const editorContent = quillInstanceRef.current.root.innerHTML;
      if (value !== editorContent) {
        const selection = quillInstanceRef.current.getSelection();
        quillInstanceRef.current.root.innerHTML = value;
        if (selection) {
          quillInstanceRef.current.setSelection(selection.index, selection.length);
        }
      }
    }
  }, [value]);

  return <div ref={editorRef} style={{ minHeight: '500px' }} />;
};

export default ReactQuillEditor;