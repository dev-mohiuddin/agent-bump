import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import QuillBlotFormatter from 'quill-blot-formatter';

// --- The Core of the Fix: A Custom Image Blot ---
// 1. We import the existing Image Blot from Quill's core
const Image = Quill.import('formats/image');

// 2. We extend the class to add `style` and `class` to the formats
class CustomImage extends Image {
  static formats(domNode) {
    const formats = super.formats(domNode);
    // Read the style and class attributes from the DOM node
    if (domNode.hasAttribute('style')) {
      formats.style = domNode.getAttribute('style');
    }
    if (domNode.hasAttribute('class')) {
      formats.class = domNode.getAttribute('class');
    }
    return formats;
  }

  format(name, value) {
    // Apply style and class attributes to the DOM node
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
      // For any other format, fall back to the parent method
      super.format(name, value);
    }
  }
}

// 3. Register our new, improved Image Blot, overwriting the default one
Quill.register(CustomImage, true);
// Also register the blot formatter module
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

  console.log("ReactQuillEditor called")

  // Initialization Effect
  useEffect(() => {
    if (editorRef.current && !quillInstanceRef.current) {
      const quill = new Quill(editorRef.current, {
        modules: {
          toolbar: toolbarOptions,
          blotFormatter: {} // Enable the module
        },
        placeholder: 'Compose an epic...',
        theme: 'snow',
      });

      quill.root.innerHTML = value;
      quillInstanceRef.current = quill;

      // The 'text-change' event will now fire correctly for image resizes/alignments
      quill.on('text-change', (delta, oldDelta, source) => {
        if (source === 'user') {
          onChange(quill.root.innerHTML);
        }
      });
    }
  }, [value]); // Run only once

  // Syncing Effect (from parent to editor)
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