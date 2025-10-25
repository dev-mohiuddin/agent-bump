// src/App.js

import React, { useEffect, useState } from 'react';
import PerfectEditor from './ReactQuillEditor';
import './editor.css';

// We need to import the Quill stylesheet to style the rendered content
import 'react-quill/dist/quill.snow.css'; 
import { useDispatch } from 'react-redux';
import { setHtmlContent } from '@/redux/slice/blog/single-blog';

function Editor({content, setContent}) {
  // State to hold the HTML content from the editor
  // const [content, setContent] = useState('');
  const dispatch = useDispatch(); useDispatch();

  const handleSave = () => {
    // Here you would typically send 'content' to your server
    // to save it as a blog post in your database.
    console.log("Saving content:", content);
    alert("Blog post content saved! Check the console.");
  };

  // useEffect(() => {
  //   dispatch(setHtmlContent(content));
  // }, [content, dispatch]);



  return (
    <div className="App">
      {/* <header>
        <h1>My Perfect Blog Editor</h1>
        <p>Create and edit your posts with all the features you need.</p>
      </header> */}

      <main className="editor-container">
        <PerfectEditor 
          value={content} 
          onChange={setContent} 
        />
        {/* <button className="save-button" onClick={handleSave}>
          Save Post
        </button> */}
      </main>

      {/* <section className="preview-section">
        <h2>Live Preview</h2>
        <div 
          className="ql-snow" // Use Quill's 'snow' theme class for styling
        >
          <div 
            className="ql-editor" // Use Quill's 'editor' class for styling
            dangerouslySetInnerHTML={{ __html: content }} 
          />
        </div>
      </section> */}
    </div>
  );
}

export default Editor;