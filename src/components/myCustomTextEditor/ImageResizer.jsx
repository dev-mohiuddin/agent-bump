import React, { useEffect, useState, useCallback, useRef } from 'react';
import { AlignLeftIcon, AlignCenterIcon, AlignRightIcon } from './Icons';

const ImageResizer = ({ imageElement, editorRef, onUpdate }) => {
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const resizerRef = useRef(null);

  // Calculate and set the position of the resizer overlay
  const updatePosition = useCallback(() => {
    if (imageElement && editorRef.current) {
      const editorRect = editorRef.current.getBoundingClientRect();
      const imageRect = imageElement.getBoundingClientRect();
      
      setPosition({
        top: imageRect.top - editorRect.top + editorRef.current.scrollTop,
        left: imageRect.left - editorRect.left + editorRef.current.scrollLeft,
        width: imageRect.width,
        height: imageRect.height,
      });
    }
  }, [imageElement, editorRef]);

  // Update position when the image changes or window is resized/scrolled
  useEffect(() => {
    updatePosition();
    const editorNode = editorRef.current; // Capture ref value
    
    window.addEventListener('resize', updatePosition);
    editorNode?.addEventListener('scroll', updatePosition);

    return () => {
      window.removeEventListener('resize', updatePosition);
      editorNode?.removeEventListener('scroll', updatePosition);
    };
  }, [imageElement, updatePosition, editorRef]);

  // --- RESIZE LOGIC ---
  const handleMouseDown = (e) => {
    e.preventDefault();
    const initialWidth = imageElement.offsetWidth;
    const startX = e.clientX;

    const handleMouseMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      let newWidth = initialWidth + dx;
      
      // Enforce a minimum size
      if (newWidth < 50) newWidth = 50; 

      imageElement.style.width = `${newWidth}px`;
      imageElement.style.height = 'auto'; // Maintain aspect ratio
      updatePosition(); // Update the resizer box as the image size changes
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      onUpdate(); // Final update to sync content state
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };
  
  // --- ALIGNMENT LOGIC (CORRECTED) ---
  const handleAlign = (alignment) => {
    if (!imageElement) return;

    // Find the parent block element (e.g., <p> or <div>)
    const parentBlock = imageElement.closest('p, div');

    if (parentBlock) {
      // 1. Clear any conflicting inline styles from the image itself.
      imageElement.style.float = 'none';
      imageElement.style.display = ''; // Let parent's text-align work
      imageElement.style.marginLeft = '';
      imageElement.style.marginRight = '';

      // 2. Apply the text-align style to the parent block element.
      parentBlock.style.textAlign = alignment;
      
    } else {
      // Fallback for rare cases where the image is not in a block element
      console.warn("Image is not wrapped in a <p> or <div> tag. Alignment may be unpredictable.");
      imageElement.style.display = 'block';
      imageElement.style.float = 'none';
      switch (alignment) {
        case 'left':
          imageElement.style.marginLeft = '0';
          imageElement.style.marginRight = '100%';
          break;
        case 'center':
          imageElement.style.marginLeft = '50%';
          imageElement.style.marginRight = 'auto';
          break;
        case 'right':
          imageElement.style.marginLeft = '100%';
          imageElement.style.marginRight = '0';
          break;
        default:
          break;
      }
    }

    // 3. Trigger the state update in the parent component to save the changes.
    onUpdate();
  };

  return (
    <div
      ref={resizerRef}
      className="absolute border-2 border-blue-500"
      style={{ ...position, pointerEvents: 'none' }} // Clicks go "through" the box
    >
      {/* Alignment Toolbar */}
      <div 
        className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-md p-1 flex space-x-1" 
        style={{ pointerEvents: 'auto' }}
      >
        <button onClick={() => handleAlign('left')} className="p-1.5 hover:bg-gray-200 rounded"><AlignLeftIcon /></button>
        <button onClick={() => handleAlign('center')} className="p-1.5 hover:bg-gray-200 rounded"><AlignCenterIcon /></button>
        <button onClick={() => handleAlign('right')} className="p-1.5 hover:bg-gray-200 rounded"><AlignRightIcon /></button>
      </div>
      
      {/* Resize Handles */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
        <div
          key={pos}
          onMouseDown={handleMouseDown}
          className={`absolute w-3 h-3 bg-white border border-blue-500 ${pos.includes('left') ? '-left-1.5' : '-right-1.5'} ${pos.includes('top') ? '-top-1.5' : '-bottom-1.5'}`}
          style={{ cursor: 'nwse-resize', pointerEvents: 'auto' }} // Make handles clickable
        />
      ))}
    </div>
  );
};

export default ImageResizer;