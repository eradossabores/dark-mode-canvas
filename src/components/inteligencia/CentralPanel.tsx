import { useQuery } from '@tanstack/react-query';
import { Loader2, RefreshCw } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import ErrorBoundary from '@/components/ErrorBoundary';
import { ChatWindow, type CentralPageContext } from '@/components/inteligencia/ChatWindow';
import { conversationAction } from '@/lib/inteligencia/api';

export interface CentralPanelProps { pageContext?: CentralPageContext; autoVoice?: boolean; compact?: boolean; className?: string }

/** Single entry point for the Central de Inteligência UI: used by the full page and the floating panel. */
export function CentralPanel({ pageContext, autoVoice, compact, className }: CentralPanelProps) {
  const { factoryId, factoryName, user } = useAuth();
  const history = useQuery({
    queryKey: ['central-ai-history', user?.id, factoryId],
    queryFn: () => { if (!factoryId) throw new Error('Escolha a fábrica para consultar.'); return conversationAction(factoryId, 'history'); },
    enabled: Boolean(factoryId && user), staleTime: 0, retry: false, refetchOnWindowFocus: false,
  });
  if (!factoryId) return <p className="p-6 text-muted-foreground">Selecione uma fábrica para abrir a central.</p>;
  if (history.isPending) return <div className="flex min-h-72 items-center justify-center gap-3 text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Carregando sua conversa…</div>;
  if (history.error || !history.data) return <div role="alert" className="space-y-4 p-6"><p className="text-destructive">{history.error?.message ?? 'Conversa não disponível.'}</p><Button variant="outline" onClick={() => void history.refetch()}><RefreshCw />Tentar novamente</Button></div>;
  return <ErrorBoundary><ChatWindow key={`${user?.id}:${factoryId}`} record={history.data} factoryId={factoryId} factoryName={factoryName ?? 'Minha fábrica'} pageContext={pageContext} autoVoice={autoVoice} compact={compact} className={className} /></ErrorBoundary>;
}
