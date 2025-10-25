import React, { useState, useEffect, useCallback } from 'react';
// Make sure to import the new ImageIcon
import { BoldIcon, ItalicIcon, UnderlineIcon, ListOlIcon, ListUlIcon, AlignLeftIcon, AlignCenterIcon, AlignRightIcon, ImageIcon } from './Icons';

// Add `onImageClick` to the props
const Toolbar = ({ editorRef, onImageClick }) => {
  const [activeFormats, setActiveFormats] = useState({});

  // ... (the applyFormat, updateActiveFormats, useEffect, and FormatButton functions remain the same)
  const applyFormat = (command) => {
    document.execCommand(command, false, null);
    editorRef.current.focus();
    updateActiveFormats();
  };
  
  const updateActiveFormats = useCallback(() => { /* ... no change here ... */ }, []);
  useEffect(() => { /* ... no change here ... */ }, [editorRef, updateActiveFormats]);
  
  const FormatButton = ({ command, icon, children, onClick }) => {
    const isActive = activeFormats[command];
    const activeClass = isActive ? 'bg-sky-200 text-sky-800' : 'bg-gray-100 hover:bg-gray-200';
    
    // The main change is here to handle a custom onClick for the image button
    const handleMouseDown = (e) => {
      e.preventDefault();
      if (onClick) {
        onClick();
      } else if (command) {
        applyFormat(command);
      }
    };

    return (
      <button
        onMouseDown={handleMouseDown}
        className={`p-2 rounded-md transition-colors duration-150 ${activeClass}`}
        title={command ? command.replace(/([A-Z])/g, ' $1').trim() : 'Add Image'}
      >
        {icon || children}
      </button>
    );
  };
  // ...

  return (
    <div className="bg-gray-50 border-b border-gray-300 p-2 flex items-center space-x-2 flex-wrap">
      <FormatButton command="bold" icon={<BoldIcon />} />
      <FormatButton command="italic" icon={<ItalicIcon />} />
      <FormatButton command="underline" icon={<UnderlineIcon />} />
      <div className="w-px h-6 bg-gray-300 mx-2"></div>
      <FormatButton command="insertUnorderedList" icon={<ListUlIcon />} />
      <FormatButton command="insertOrderedList" icon={<ListOlIcon />} />
      {/* --- New Image Button --- */}
      <FormatButton icon={<ImageIcon />} onClick={onImageClick} />
      <div className="w-px h-6 bg-gray-300 mx-2"></div>
      <FormatButton command="justifyLeft" icon={<AlignLeftIcon />} />
      <FormatButton command="justifyCenter" icon={<AlignCenterIcon />} />
      <FormatButton command="justifyRight" icon={<AlignRightIcon />} />
    </div>
  );
};

export default Toolbar;