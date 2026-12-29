import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Check, Code2, Copy } from 'lucide-react';

export function Markdown({ content, onOpenCode }) {
  return <div className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}
    components={{ pre: props => <CodeBlock {...props} onOpenCode={onOpenCode}/> }}>{content || ''}</ReactMarkdown></div>;
}
function CodeBlock({ children, onOpenCode }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const language = children?.props?.className?.match(/language-([\w+#-]+)/)?.[1] || 'text';
  async function copy() {
    try { await navigator.clipboard.writeText(ref.current?.textContent || ''); setCopied(true); }
    catch { setFailed(true); }
    setTimeout(() => { setCopied(false); setFailed(false); }, 1800);
  }
  return <div className="code-block"><div className="code-bar"><span>{language}</span><div>
    {onOpenCode && <button onClick={() => onOpenCode(ref.current?.textContent || '', language)}><Code2 size={14}/>Open</button>}
    <button onClick={copy}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : failed ? 'Unavailable' : 'Copy'}</button>
  </div></div><pre ref={ref}>{children}</pre></div>;
}
