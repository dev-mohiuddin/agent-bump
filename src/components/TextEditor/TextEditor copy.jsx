import React, { useEffect, useRef } from 'react';
import { useQuill } from 'react-quilljs';
// import BlotFormatter from 'quill-blot-formatter';
import 'quill/dist/quill.snow.css';


// import { useQuill } from '../../packages/react-quilljs';
// import BlotFormatter from '../../packages/quill-blot-formatter';
// import '../../packages/quill/dist/quill.snow.css';
import BlotFormatter from '../../packages/quill-blot-formatter.min.js';

import './editor-theme.css';

const TextEditor = ({ content, setContent }) => {


  console.log("Editor Called")

  const { quill, quillRef, Quill } = useQuill({
    modules: { blotFormatter: {} },
  });

  const isInitialContentSet = useRef(false);

  if (Quill && !quill) {

    const Image = Quill.import('formats/image');


    class ImageWithStyle extends Image {

      static formats(domNode) {
        const formats = super.formats(domNode);

        if (domNode.hasAttribute('style')) {
          formats.style = domNode.getAttribute('style');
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
        } else {
          super.format(name, value);
        }
      }
    }

    Quill.register('modules/blotFormatter', BlotFormatter);
    Quill.register('formats/image', ImageWithStyle, true); 
  }

  useEffect(() => {
    if (!quill) return;

    const handleChange = (delta, oldDelta, source) => {
      if (source === 'user') {
        const editorContent = quill.root.innerHTML;
        setContent(editorContent);
      }
    };

    quill.on('text-change', handleChange);

    return () => {
      quill.off('text-change', handleChange);
    };
  }, [quill, setContent]);


  useEffect(() => {
    if (!quill || !content) return;

    if (content !== quill.root.innerHTML && !isInitialContentSet.current) {
      quill.clipboard.dangerouslyPasteHTML(content);
      isInitialContentSet.current = true;
    }
  }, [quill, content]);




  return (
    <div className=''>
      <div ref={quillRef} className="rounded-md" />
    </div>
  );
};

export default TextEditor;