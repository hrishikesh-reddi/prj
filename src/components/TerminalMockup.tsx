import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2 } from 'lucide-react';

type Line = { prompt: string; text: string; accent: string };

const LINES: Line[] = [
  { prompt: '~/agents', text: 'hermes spawn --tool=web-research', accent: 'text-terminal-green' },
  { prompt: 'python', text: 'claude.stream("build this feature")', accent: 'text-[#f7d13b]' },
  { prompt: '~/infra', text: 'nvidia.serve --gpu=h100', accent: 'text-terminal-green' },
  { prompt: 'node', text: 'await openai.chat({ model: "gpt-5" })', accent: 'text-[#f7d13b]' },
  { prompt: '~/agents', text: 'deepseek infer --reasoning=deep', accent: 'text-terminal-green' },
  { prompt: '~/infra', text: 'n8n deploy --flow=agent-pipeline', accent: 'text-[#f7d13b]' },
  { prompt: 'python', text: 'mistral.complete({ tools: [...] })', accent: 'text-terminal-green' },
];

const FLOATERS = [
  { label: 'OPENAI', top: '5%', left: '-2%' },
  { label: 'NVIDIA', top: '18%', left: '86%' },
  { label: 'CLAUDE', top: '35%', left: '-6%' },
  { label: 'GROK', top: '50%', left: '92%' },
  { label: 'DEEPSEEK', top: '68%', left: '-4%' },
  { label: 'N8N', top: '80%', left: '88%' },
  { label: 'MISTRAL', top: '92%', left: '8%' },
  { label: 'HERMES', top: '25%', left: '94%' },
];

const TerminalMockup: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState<'typing' | 'hold' | 'deleting'>('typing');

  useEffect(() => {
    const line = LINES[idx].text;
    let timer: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (typed.length < line.length) {
        timer = setTimeout(() => setTyped(line.slice(0, typed.length + 1)), 45);
      } else {
        timer = setTimeout(() => setPhase('hold'), 1200);
      }
    } else if (phase === 'hold') {
      timer = setTimeout(() => setPhase('deleting'), 400);
    } else {
      if (typed.length > 0) {
        timer = setTimeout(() => setTyped(line.slice(0, typed.length - 1)), 25);
      } else {
        setIdx((i) => (i + 1) % LINES.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timer);
  }, [idx, typed, phase]);

  return (
    <div className="relative w-full max-w-[620px] mx-auto">
      {/* Decorative rings */}
      <div className="absolute -inset-6 rounded-2xl border border-terminal-green/10" />
      <div className="absolute -inset-10 rounded-3xl border border-terminal-green/5" />

      {/* Floating skill chips */}
      {FLOATERS.map((f) => (
        <motion.span
          key={f.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 2 }}
          className="absolute z-20 text-[10px] font-bold tracking-widest text-terminal-green border border-terminal-green/40 bg-black/70 px-2.5 py-1 rounded-full backdrop-blur-sm"
          style={{ top: f.top, left: f.left }}
        >
          {f.label}
        </motion.span>
      ))}

      {/* Terminal window */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative z-10 rounded-lg border border-terminal-green/25 bg-black/80 backdrop-blur-md shadow-2xl shadow-terminal-green/10"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-3 text-xs text-gray-500 font-mono flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5" /> hrishikesh@portfolio: ~
          </span>
        </div>

        <div className="p-6 font-mono text-sm sm:text-base min-h-[200px] flex flex-col gap-4">
          <p className="text-gray-500 text-xs">// agents, models, and things that ship</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-2"
            >
              <span className="text-gray-500 shrink-0">{LINES[idx].prompt} $</span>
              <span className={`break-all ${LINES[idx].accent}`}>
                {typed}
                <span className="inline-block w-2 h-4 bg-terminal-green animate-pulse align-middle ml-0.5" />
              </span>
            </motion.div>
          </AnimatePresence>

          <div className="mt-auto pt-4 grid grid-cols-2 gap-2 text-[11px] text-gray-500">
            <span>&gt; OpenAI · NVIDIA · Anthropic</span>
            <span>&gt; DeepSeek · Mistral · n8n</span>
            <span>&gt; agents running 24/7</span>
            <span>&gt; let's ship something</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TerminalMockup;
