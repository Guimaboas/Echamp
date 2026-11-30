export type Championship = {
  id: number; nome: string; modalidade: string; equipes: number; formato: string;
  status: 'andamento' | 'inscricoes' | 'esgotado' | 'encerrado';
  temporada: string; vagasDisponiveis: number; inscricaoAte: string; whatsapp: string;
  descricao: string; sobre: string; info: string[];
};

const WHATSAPP = '5512996879640';

export const championships: Championship[] = [
  { id: 1, nome: 'Copa eChamp Paulista', modalidade: 'Futebol', equipes: 16, formato: 'Mata-mata', status: 'andamento', temporada: '2026', vagasDisponiveis: 0, inscricaoAte: '2026-10-30', whatsapp: WHATSAPP, descricao: 'Uma competição estadual com confrontos eliminatórios e 16 equipes em busca do título.', sobre: 'A Copa eChamp Paulista reúne equipes de futebol em uma disputa organizada em formato mata-mata.', info: ['16 equipes participantes', 'Confrontos eliminatórios', 'Inscrições encerradas'] },
  { id: 2, nome: 'eChamp Arena Cup', modalidade: 'Futsal', equipes: 12, formato: 'Grupos + mata-mata', status: 'inscricoes', temporada: '2026', vagasDisponiveis: 4, inscricaoAte: '2026-12-15', whatsapp: WHATSAPP, descricao: 'Torneio de futsal com fase de grupos e confrontos eliminatórios.', sobre: 'A eChamp Arena Cup reúne equipes de futsal em uma competição dinâmica, com primeira fase em grupos e etapa final eliminatória.', info: ['12 equipes previstas', 'Fase de grupos + mata-mata', 'Inscrições abertas'] },
  { id: 3, nome: 'Desafio eChamp Open', modalidade: 'Vôlei', equipes: 8, formato: 'Pontos corridos', status: 'esgotado', temporada: '2026', vagasDisponiveis: 0, inscricaoAte: '2026-12-20', whatsapp: WHATSAPP, descricao: 'Competição de vôlei em pontos corridos para oito equipes.', sobre: 'O Desafio eChamp Open organiza a disputa entre equipes de vôlei em sistema de pontos corridos.', info: ['8 equipes previstas', 'Sistema de pontos corridos', 'Vagas esgotadas'] },
  { id: 4, nome: 'Copa dos Campeões', modalidade: 'Futebol', equipes: 16, formato: 'Mata-mata', status: 'encerrado', temporada: '2026', vagasDisponiveis: 0, inscricaoAte: '2026-10-01', whatsapp: WHATSAPP, descricao: 'Copa eliminatória já concluída, com histórico disponível para consulta.', sobre: 'A Copa dos Campeões reuniu 16 equipes de futebol em confrontos eliminatórios. A competição está encerrada.', info: ['16 equipes participantes', 'Formato mata-mata', 'Competição encerrada'] },
  { id: 5, nome: 'eChamp Junior', modalidade: 'Futebol', equipes: 10, formato: 'Grupos', status: 'andamento', temporada: '2026', vagasDisponiveis: 0, inscricaoAte: '2026-10-15', whatsapp: WHATSAPP, descricao: 'Campeonato de futebol com dez equipes distribuídas em grupos.', sobre: 'O eChamp Junior organiza equipes em grupos e permite acompanhar as principais informações da competição.', info: ['10 equipes participantes', 'Disputa em grupos', 'Competição em andamento'] },
  { id: 6, nome: 'Liga eChamp 2026', modalidade: 'Futsal', equipes: 14, formato: 'Pontos corridos', status: 'andamento', temporada: '2026', vagasDisponiveis: 0, inscricaoAte: '2026-10-10', whatsapp: WHATSAPP, descricao: 'Liga de futsal em pontos corridos com 14 equipes participantes.', sobre: 'A Liga eChamp 2026 reúne 14 equipes em uma temporada de pontos corridos.', info: ['14 equipes participantes', 'Sistema de pontos corridos', 'Temporada 2026'] },
];

export function getSituation(item: Championship) {
  const prazoEncerrado = new Date(`${item.inscricaoAte}T23:59:59`) < new Date();
  if (item.vagasDisponiveis <= 0 && item.status === 'esgotado') return { label: 'Vagas esgotadas', closed: true, filter: 'esgotado' };
  if (prazoEncerrado || item.status === 'encerrado') return { label: 'Inscrições encerradas', closed: true, filter: 'encerrado' };
  if (item.status === 'andamento') return { label: 'Em andamento', closed: true, filter: 'andamento' };
  return { label: 'Inscrições abertas', closed: false, filter: 'inscricoes' };
}
