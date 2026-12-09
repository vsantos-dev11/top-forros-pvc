/* ===== DADOS DA EMPRESA — edite aqui ===== */
export const CONFIG = {
  empresa: 'Top Forros PVC',
  whatsapp: '5511987654321', // DDI + DDD + número, só dígitos
  whatsappTexto: '(11) 98765-4321',
  telefone: '+551134567890',
  telefoneTexto: '(11) 3456-7890',
  instagram: 'topforrospvc',
  facebook: 'topforrospvc',
  regiao: 'São Paulo e Grande SP',
  experiencia: '12 anos de experiência em forros PVC',
  // Link do perfil da empresa no Google (página de avaliações)
  googleAvaliacoes: 'https://www.google.com/search?q=Top+Forros+PVC',
};

export const MSG_ORCAMENTO = 'Olá! Gostaria de um orçamento.';

export const waLink = (msg: string = MSG_ORCAMENTO) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
