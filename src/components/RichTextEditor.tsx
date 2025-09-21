import React, { useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = "Nhập mô tả...",
  error,
  className = ""
}) => {
  const quillRef = useRef<ReactQuill>(null);

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      ['link'],
      [{ 'align': [] }],
      ['clean']
    ],
  };

  const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike',
    'list', 'bullet', 'indent',
    'link', 'align'
  ];

  return (
    <div className={className}>
      <div className={`border rounded-lg ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <ReactQuill
          ref={quillRef}
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          style={{
            minHeight: '200px'
          }}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      
      <style jsx global>{`
        .ql-editor {
          min-height: 150px;
          font-size: 14px;
          line-height: 1.5;
        }
        
        .ql-toolbar {
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .ql-container {
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
        }
        
        .ql-editor.ql-blank::before {
          color: #9ca3af;
          font-style: normal;
        }
        
        .ql-editor h1 {
          font-size: 1.5em;
          font-weight: 600;
          margin-bottom: 0.5em;
        }
        
        .ql-editor h2 {
          font-size: 1.25em;
          font-weight: 600;
          margin-bottom: 0.5em;
        }
        
        .ql-editor h3 {
          font-size: 1.125em;
          font-weight: 600;
          margin-bottom: 0.5em;
        }
        
        .ql-editor ul, .ql-editor ol {
          margin-bottom: 1em;
        }
        
        .ql-editor li {
          margin-bottom: 0.25em;
        }
        
        .ql-editor p {
          margin-bottom: 0.75em;
        }
        
        .ql-editor a {
          color: #3b82f6;
          text-decoration: underline;
        }
        
        .ql-editor strong {
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;