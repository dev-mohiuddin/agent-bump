// src/PerfectEditor.js

import React from 'react';
import ReactQuill, { Quill } from 'react-quill';
import BlotFormatter2 from '@enzedonline/quill-blot-formatter2';
import hljs from 'highlight.js';

// --- Import Quill and 3rd-party CSS ---
import 'react-quill/dist/quill.snow.css'; // Main Quill styles
// import '@enzedonline/quill-blot-formatter2/dist/quill-blot-formatter.min.css'; // Formatter styles
import 'highlight.js/styles/monokai-sublime.css'; // Syntax highlighting theme

// --- Register the blot formatter module with Quill ---
// This must be done BEFORE the editor is created.
Quill.register('modules/blotFormatter2', BlotFormatter2);

// --- Configure syntax highlighting ---
hljs.configure({
  languages: ['javascript', 'ruby', 'python', 'java', 'cpp', 'sql', 'html', 'css'],
});

// --- Define All Available Formats ---
// This is the whitelist of formats that the editor will allow.
// It's important to include all formats you've configured in the toolbar.
const formats = [
  'header', 'font', 'size',
  'bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block',
  'color', 'background',
  'list', 'bullet', 'indent',
  'link', 'image', 'video',
  'align',
  // Formats used by the blot-formatter
  'float', 'height', 'width',
];

// --- Define the Full Toolbar Configuration ---
const modules = {
  // Register the blot-formatter module
  blotFormatter2: {
    // All default options are enabled (resize, align, etc.)
    align: {
      allowAligning: true,
      alignments: ['left', 'center', 'right']
    },
    delete: {
      allowKeyboardDelete: true,
    },
    image: {
      allowAltTitleEdit: true,
      allowCompressor: true
    },
    resize: {
    allowResizing: true,
    allowResizeModeChange: false,
    useRelativeSize: false,
    imageOversizeProtection: false,
    minimumWidthPx: 25,
  },
  },

  // Configure the syntax highlighting module
  syntax: {
    highlight: text => hljs.highlightAuto(text).value,
  },
  // Configure the main toolbar
  toolbar: {
    container: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      ['blockquote', 'code-block'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['link', 'image', 'video'],
      ['clean'], // The 'clean' button removes all formatting
    ],
  },
};


const PerfectEditor = ({ value, onChange }) => {
  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      modules={modules}
      formats={formats}
      placeholder="Start writing your amazing blog post..."
      style={{ height: '400px', marginBottom: '40px' }}
    />
  );
};

export default PerfectEditor;