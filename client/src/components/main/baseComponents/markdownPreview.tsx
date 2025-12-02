import React from 'react';
import ReactMarkdown from 'react-markdown';
import './markdownPreview.css';

interface MarkdownPreviewProps {
  text: string;
}

const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ text }) => (
  <div className='markdown-preview'>
    <ReactMarkdown>{text}</ReactMarkdown>
  </div>
);

export default MarkdownPreview;
