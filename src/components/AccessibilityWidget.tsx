import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Type, Sun, Moon, X } from 'lucide-react';

const AccessibilityWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState('normal');
  const [contrast, setContrast] = useState('normal');

  // Toggle widget visibility
  const toggleWidget = () => {
    setIsOpen(!isOpen);
  };

  // Handle font size change
  const changeFontSize = (size: string) => {
    setFontSize(size);
    
    // Apply font size to the document
    const htmlElement = document.querySelector('html');
    if (htmlElement) {
      switch (size) {
        case 'small':
          htmlElement.style.fontSize = '14px';
          break;
        case 'normal':
          htmlElement.style.fontSize = '16px';
          break;
        case 'large':
          htmlElement.style.fontSize = '18px';
          break;
        case 'x-large':
          htmlElement.style.fontSize = '20px';
          break;
        default:
          htmlElement.style.fontSize = '16px';
      }
    }
  };

  // Handle contrast change
  const changeContrast = (mode: string) => {
    setContrast(mode);
    
    // Apply contrast to the document
    const bodyElement = document.querySelector('body');
    if (bodyElement) {
      bodyElement.classList.remove('high-contrast', 'dark-mode');
      
      if (mode === 'high-contrast') {
        bodyElement.classList.add('high-contrast');
      } else if (mode === 'dark-mode') {
        bodyElement.classList.add('dark-mode');
      }
    }
  };

  return (
    <>
      {/* Accessibility button */}
      <motion.button
        aria-label="Accessibility options"
        className="fixed bottom-24 right-6 z-40 bg-salon-gold text-white p-3 rounded-full shadow-lg"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleWidget}
      >
        <Eye size={24} />
      </motion.button>

      {/* Accessibility panel */}
      <motion.div
        className="fixed bottom-24 right-6 z-50 bg-white p-6 rounded-lg shadow-xl w-72"
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ 
          opacity: isOpen ? 1 : 0, 
          scale: isOpen ? 1 : 0.8,
          y: isOpen ? 0 : 50,
          pointerEvents: isOpen ? 'auto' : 'none'
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Accessibility Options</h3>
          <button 
            aria-label="Close accessibility panel"
            className="text-gray-500 hover:text-gray-700"
            onClick={toggleWidget}
          >
            <X size={20} />
          </button>
        </div>

        {/* Font size options */}
        <div className="mb-6">
          <h4 className="flex items-center text-sm font-medium mb-3">
            <Type size={16} className="mr-2" />
            Text Size
          </h4>
          <div className="grid grid-cols-4 gap-2">
            <button
              aria-label="Small text size"
              className={`p-2 text-xs border rounded-md ${fontSize === 'small' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeFontSize('small')}
            >
              A
            </button>
            <button
              aria-label="Normal text size"
              className={`p-2 text-sm border rounded-md ${fontSize === 'normal' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeFontSize('normal')}
            >
              A
            </button>
            <button
              aria-label="Large text size"
              className={`p-2 text-base border rounded-md ${fontSize === 'large' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeFontSize('large')}
            >
              A
            </button>
            <button
              aria-label="Extra large text size"
              className={`p-2 text-lg border rounded-md ${fontSize === 'x-large' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeFontSize('x-large')}
            >
              A
            </button>
          </div>
        </div>

        {/* Contrast options */}
        <div>
          <h4 className="flex items-center text-sm font-medium mb-3">
            <Sun size={16} className="mr-2" />
            Display Mode
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <button
              aria-label="Normal contrast"
              className={`p-2 text-xs border rounded-md flex flex-col items-center ${contrast === 'normal' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeContrast('normal')}
            >
              <Sun size={16} className="mb-1" />
              Normal
            </button>
            <button
              aria-label="High contrast"
              className={`p-2 text-xs border rounded-md flex flex-col items-center ${contrast === 'high-contrast' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeContrast('high-contrast')}
            >
              <Sun size={16} className="mb-1" />
              High Contrast
            </button>
            <button
              aria-label="Dark mode"
              className={`p-2 text-xs border rounded-md flex flex-col items-center ${contrast === 'dark-mode' ? 'bg-salon-pink text-white border-salon-pink' : 'border-gray-300'}`}
              onClick={() => changeContrast('dark-mode')}
            >
              <Moon size={16} className="mb-1" />
              Dark
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default AccessibilityWidget;