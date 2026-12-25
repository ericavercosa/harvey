export interface Category { id: string; name: string }
export const CATEGORIES: Category[] = [
  { id: 'historia', name: 'História' }, { id: 'geopolitica', name: 'Geopolítica' }, { id: 'economia', name: 'Economia' },
  { id: 'literatura', name: 'Literatura' }, { id: 'esportes', name: 'Esportes' }, { id: 'musica', name: 'Música' },
  { id: 'ciencia', name: 'Ciência' }, { id: 'tecnologia', name: 'Tecnologia' }, { id: 'psicologia', name: 'Psicologia' },
  { id: 'geografia', name: 'Geografia' }, { id: 'negocios', name: 'Negócios e empreendedorismo' },
  { id: 'politica-sociedade', name: 'Política e sociedade' }, { id: 'arte-cultura', name: 'Arte e cultura' },
  { id: 'comunicacao', name: 'Comunicação e negociação' }, { id: 'turismo', name: 'Turismo e viagens' },
  { id: 'gastronomia', name: 'Gastronomia e vinhos' }, { id: 'filosofia', name: 'Filosofia' },
  { id: 'desenvolvimento', name: 'Desenvolvimento pessoal' },
]
export const DEFAULT_PRIORITIES = ['historia', 'geopolitica', 'economia', 'literatura', 'esportes']
export const SERIES: Record<string, string> = {
  'a-ciencia-explica': 'A ciência explica', 'alem-das-paginas': 'Além das páginas', 'como-chegamos-ate-aqui': 'Como chegamos até aqui',
  'entenda-o-cenario': 'Entenda o cenário', 'a-palavra-certa': 'A palavra certa', 'por-tras-da-musica': 'Por trás da música',
  'especial-da-semana': 'Especial da semana',
}
const names = new Map(CATEGORIES.map((c) => [c.id, c.name]))
export const categoryName = (id: string) => names.get(id) ?? id
