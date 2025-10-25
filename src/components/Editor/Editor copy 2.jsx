import React, { useState } from 'react';
import ReactQuillEditor from './ReactQuillEditor';
import 'quill/dist/quill.snow.css';
// import 'quill-blot-formatter/dist/quill-blot-formatter.min.css';
import './editor.css'; // Your existing styles

// Define an initial value for the editor
// const initialContent = `
//   <p>Hello World!</p>
//   <p>This is a <strong>feature-rich</strong> text editor built with Quill in React.</p>
//   <p>The state is now controlled by React's <strong>useState</strong> hook!</p>
//   <p><br></p>
// `;

function App({content, setContent}) {

    console.log("content")
  // Create the state for the editor's content
//   const [content, setContent] = useState(initialContent);

  // This function will be passed to the editor component
  const handleContentChange = (newContent) => {
    setContent(newContent);
  };


  console.log("editor called")

  return (
    <div>
      <div className="app-container">
        <header className="app-header">
          <h1>AI Generated Blog</h1>
          {/* <div>
            <button className="header-button" onClick={() => navigator.clipboard.writeText(content)}>
              Copy HTML
            </button>
            <button className="header-button" onClick={() => console.log('Saved:', content)}>
              Save
            </button>
          </div> */}
        </header>
        
        <div className="editor-wrapper">
          <ReactQuillEditor 
            value={content} 
            onChange={handleContentChange} 
          />
        </div>

        {/* Optional: Add a section to display the raw HTML for debugging */}
        {/* <div className=" w-[80vw] h-[80vh] relative overflow-y-auto ">
          <h2>Live HTML Content:</h2>
          <pre className=" absolute">{content}</pre>
        </div> */}
      </div>
    </div>
  );
}

export default App;