// src/quillSetup.js

import Quill from 'quill';
import QuillBlotFormatter from 'quill-blot-formatter';

// --- THE CRITICAL FIX: EXTEND THE IMAGE BLOT ---
// 1. Import the base Image blot
const Image = Quill.import('formats/image');

// 2. Extend the class to add style and class attributes
class CustomImage extends Image {
  // This is the critical part that was missing.
  // It tells Quill to recognize this blot by the name 'image'
  static blotName = 'image';

  // This allows Quill to find the blot by its tag name
  static tagName = 'IMG';

  // This method reads attributes from the DOM node into Quill's data model
  static formats(domNode) {
    const formats = {};
    if (domNode.hasAttribute('style')) {
      formats.style = domNode.getAttribute('style');
    }
    if (domNode.hasAttribute('class')) {
      formats.class = domNode.getAttribute('class');
    }
    // You can add more attributes here if needed (e.g., 'alt', 'data-id')
    return formats;
  }

  // This method applies format changes from Quill's data model to the DOM node
  format(name, value) {
    if (name === 'style' || name === 'class') {
      if (value) {
        this.domNode.setAttribute(name, value);
      } else {
        this.domNode.removeAttribute(name, value);
      }
    } else {
      // For any other format, use the parent's implementation
      super.format(name, value);
    }
  }
}

// 3. Register our custom blot and the formatter module
// The `true` parameter overwrites the existing 'image' blot
Quill.register(CustomImage, true);
Quill.register('modules/blotFormatter', QuillBlotFormatter);