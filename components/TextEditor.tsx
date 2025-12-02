import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Placeholder from '@tiptap/extension-placeholder';
import CharacterCount from '@tiptap/extension-character-count';
import { EditorToolbar } from './EditorToolbar';
import { EditorProps } from '../types';

export const TextEditor: React.FC<EditorProps> = ({ content, onChange, theme }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: {
          depth: 20,
        },
      }),
      Underline,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Placeholder.configure({
        placeholder: 'What is on your mind today? Start typing...',
      }),
      CharacterCount,
    ],
    content: content,
    editorProps: {
      attributes: {
        class: 'prose prose-zinc dark:prose-invert max-w-none focus:outline-none min-h-full',
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      const characterCount = editor.storage.characterCount.characters();
      const wordCount = editor.storage.characterCount.words();
      onChange(html, characterCount, wordCount);
    },
  });

  return (
    <div className="flex flex-col w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm transition-colors duration-300 h-[500px] lg:h-[65vh]">
      <div className="shrink-0 z-20 rounded-t-xl">
         <EditorToolbar editor={editor} theme={theme} />
      </div>
      <div 
        className="flex-1 overflow-y-auto bg-zinc-50/50 dark:bg-zinc-900/50 cursor-text custom-scrollbar rounded-b-xl" 
        onClick={() => editor?.chain().focus().run()}
      >
        <EditorContent editor={editor} className="h-full" />
      </div>
    </div>
  );
};