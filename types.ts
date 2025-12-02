import { Editor } from '@tiptap/react';

export interface EditorProps {
  content: string;
  onChange: (content: string, characterCount: number, wordCount: number) => void;
  theme: 'light' | 'dark';
}

export interface ToolbarProps {
  editor: Editor | null;
  theme: 'light' | 'dark';
}

export interface PostPreviewProps {
  content: string;
  wordCount: number;
  characterCount: number;
}