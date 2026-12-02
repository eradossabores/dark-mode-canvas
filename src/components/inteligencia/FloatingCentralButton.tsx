import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Minus, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CentralPanel } from '@/components/inteligencia/CentralPanel';
import type { CentralPageContext } from '@/components/inteligencia/ChatWindow';

export interface FloatingCentralButtonProps { pageLabel: string }

type PanelState = 'closed' | 'open' | 'minimized';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Global quick access to the existing Central de Inteligência (same backend, history and tools). */
export function FloatingCentralButton({ pageLabel }: FloatingCentralButtonProps) {
  const { pathname } = useLocation();
  const [state, setState] = useState<PanelState>('closed');
  const [voiceSession, setVoiceSession] = useState(0); // >0 asks the panel to start the microphone once
  const clienteMatch = pathname.match(/^\/painel\/clientes\/([^/]+)$/);
  const pageContext: CentralPageContext = { path: pathname, label: pageLabel.slice(0, 120), clienteId: clienteMatch && UUID.test(clienteMatch[1]) ? clienteMatch[1] : undefined };
  const open = state === 'open';

  useEffect(() => { if (!open) return; const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setState('minimized'); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [open]);
  if (pathname === '/painel/inteligencia') return null;

  const openPanel = (voice: boolean) => { if (voice) setVoiceSession(v => v + 1); setState('open'); };

  return <>
    {/* Panel stays mounted while minimized so the current conversation, input and audio are preserved. */}
    {state !== 'closed' && <div
      role="dialog" aria-modal="false" aria-label="Central de Inteligência" aria-hidden={!open}
      className={cn('fixed z-[110] flex flex-col bg-background shadow-2xl transition-all duration-200',
        'inset-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]',
        'sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(720px,calc(100dvh-8rem))] sm:w-[440px] sm:rounded-2xl sm:border sm:border-border sm:pt-0 sm:pb-0',
        open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-4 opacity-0')}>
      <div className="flex items-center justify-end gap-1 px-2 pt-2">
        <Button size="icon-sm" variant="ghost" aria-label="Minimizar Central" title="Minimizar" onClick={() => setState('minimized')}><Minus /></Button>
        <Button size="icon-sm" variant="ghost" aria-label="Fechar Central" title="Fechar" onClick={() => setState('closed')}><X /></Button>
      </div>
      <div className="min-h-0 flex-1 px-4 pb-3">
        <CentralPanel key={voiceSession} compact pageContext={pageContext} autoVoice={voiceSession > 0} className="h-full min-h-0" />
      </div>
    </div>}

    <AnimatePresence>{!open && <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-[60] flex flex-row-reverse items-center gap-2 sm:flex-col sm:gap-2 md:bottom-6 md:right-6">
      <Button size="icon" variant="secondary" aria-label="Perguntar por voz à Central" title="Perguntar por voz"
        className="h-9 w-9 rounded-full border border-border shadow-lg sm:h-10 sm:w-10" onClick={() => openPanel(true)}><Mic /></Button>
      <button type="button" aria-label={state === 'minimized' ? 'Reabrir Central de Inteligência' : 'Abrir Central de Inteligência'} title="Central de Inteligência"
        onClick={() => openPanel(false)}
        className="group relative flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <span aria-hidden className="absolute inset-0 rounded-full bg-primary opacity-40 motion-safe:animate-[ping_3s_ease-out_infinite]" />
        <Sparkles className="relative h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:rotate-12" />
        {state === 'minimized' && <span aria-hidden className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-accent" />}
      </button>
    </motion.div>}</AnimatePresence>
  </>;
}
