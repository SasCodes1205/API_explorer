import React, { useRef, useEffect } from "react";
import 'highlight.js/styles/atom-one-dark.css';
import "@stackoverflow/stacks/dist/css/stacks.css";
import "@stackoverflow/stacks-editor/dist/styles.css";
import { StacksEditor } from "@stackoverflow/stacks-editor";

interface StackOverflowEditorProps {
  value: string;
  onChange: (content: string) => void;
}

const StackOverflowEditor: React.FC<StackOverflowEditorProps> = ({ value, onChange }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const editorInstance = useRef<any>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    editorInstance.current = new StacksEditor(editorRef.current, value || "*Write your markdown here*");

    const backingView = editorInstance.current.backingView;
    if (!backingView) return;
    const { editorView, markdownSerializer } = backingView;

    const handleChange = () => {
      const content = markdownSerializer.serialize(editorView.state.doc);
      onChange(content);
    };

    const originalDispatch = editorView.dispatch.bind(editorView);

    editorView.dispatch = (tr) => {
      originalDispatch(tr);
      if (tr.docChanged) {
        handleChange();
      }
    };


    handleChange();

    return () => {
      editorView.dispatch = originalDispatch; 
      editorInstance.current?.destroy();
    };
  }, []);

  
  useEffect(() => {
    if (!editorInstance.current) return;

    const backingView = editorInstance.current.backingView;
    if (!backingView) return;
    const { editorView, markdownParser } = backingView;

    
    const currentMarkdown = backingView.markdownSerializer.serialize(editorView.state.doc);
    if (value !== currentMarkdown) {
      const newDoc = markdownParser.parse(value);
      const tr = editorView.state.tr.replaceWith(0, editorView.state.doc.content.size, newDoc.content);
      editorView.dispatch(tr);
    }
  }, [value]);

  return <div id="editor" ref={editorRef} />;
};

export default StackOverflowEditor;


  