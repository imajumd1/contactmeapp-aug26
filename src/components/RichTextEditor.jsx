import React, { useState } from 'react';

const RichTextEditor = ({ value, onChange, error, placeholder = "Enter your message here..." }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const formatText = (format) => {
    const textarea = document.getElementById('message');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    let formattedText = '';
    let newCursorPos = start;
    
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        newCursorPos = start + 2;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        newCursorPos = start + 1;
        break;
      case 'underline':
        formattedText = `__${selectedText}__`;
        newCursorPos = start + 2;
        break;
      case 'list':
        formattedText = `• ${selectedText}`;
        newCursorPos = start + 2;
        break;
      case 'quote':
        formattedText = `> ${selectedText}`;
        newCursorPos = start + 2;
        break;
      case 'code':
        formattedText = `\`${selectedText}\``;
        newCursorPos = start + 1;
        break;
      default:
        formattedText = selectedText;
    }
    
    const newValue = value.substring(0, start) + formattedText + value.substring(end);
    onChange(newValue);
    
    // Set cursor position after formatting
    setTimeout(() => {
      textarea.setSelectionRange(newCursorPos, newCursorPos + selectedText.length);
      textarea.focus();
    }, 0);
  };

  const insertEmoji = (emoji) => {
    const textarea = document.getElementById('message');
    const start = textarea.selectionStart;
    const newValue = value.substring(0, start) + emoji + value.substring(start);
    onChange(newValue);
    
    // Set cursor position after emoji
    setTimeout(() => {
      textarea.setSelectionRange(start + emoji.length, start + emoji.length);
      textarea.focus();
    }, 0);
  };

  const clearFormatting = () => {
    // Remove markdown formatting
    const cleanText = value
      .replace(/\*\*(.*?)\*\*/g, '$1') // Bold
      .replace(/\*(.*?)\*/g, '$1')     // Italic
      .replace(/__(.*?)__/g, '$1')     // Underline
      .replace(/^•\s*/gm, '')          // List
      .replace(/^>\s*/gm, '')          // Quote
      .replace(/`(.*?)`/g, '$1');      // Code
    
    onChange(cleanText);
  };

  return (
    <div className="rich-text-editor">
      {/* Toolbar */}
      <div className="editor-toolbar">
        <div className="toolbar-group">
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('bold')}
            title="Bold (Ctrl+B)"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('italic')}
            title="Italic (Ctrl+I)"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('underline')}
            title="Underline (Ctrl+U)"
          >
            <u>U</u>
          </button>
        </div>
        
        <div className="toolbar-group">
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('list')}
            title="Bullet List"
          >
            •
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('quote')}
            title="Quote"
          >
            "
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={() => formatText('code')}
            title="Code"
          >
            &lt;/&gt;
          </button>
        </div>
        
        <div className="toolbar-group">
          <button
            type="button"
            className="toolbar-btn emoji-btn"
            onClick={() => setIsExpanded(!isExpanded)}
            title="Insert Emoji"
          >
            😊
          </button>
          <button
            type="button"
            className="toolbar-btn"
            onClick={clearFormatting}
            title="Clear Formatting"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Emoji Picker */}
      {isExpanded && (
        <div className="emoji-picker">
          <div className="emoji-grid">
            {['😊', '👍', '❤️', '🎉', '🔥', '💯', '✨', '🌟', '💪', '🎯', '🚀', '💡', '📝', '📧', '📱', '💻'].map((emoji) => (
              <button
                key={emoji}
                type="button"
                className="emoji-item"
                onClick={() => insertEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Textarea */}
      <textarea
        id="message"
        name="message"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`message-textarea ${error ? 'error' : ''}`}
        placeholder={placeholder}
        rows="6"
        required
      />

      {/* Character Counter */}
      <div className="char-counter">
        {value.length} characters
        {value.length > 1000 && (
          <span className="char-warning"> (Consider shortening your message)</span>
        )}
      </div>

      {/* Formatting Help */}
      <div className="formatting-help">
        <small>
          <strong>Formatting:</strong> **bold** *italic* __underline__ • list > quote `code`
        </small>
      </div>
    </div>
  );
};

export default RichTextEditor;
