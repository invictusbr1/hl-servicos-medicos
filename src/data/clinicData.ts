export type ServiceCategory = 'todos' | 'consultas' | 'cardiologia' | 'exames';

export interface MedicalService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  summary: string;
  highlight?: string;
  iconKey:
    | 'heart'
    | 'stethoscope'
    | 'scan'
    | 'activity'
    | 'gauge'
    | 'clock'
    | 'flask'
    | 'shield'
    | 'clipboard';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CLINIC = {
  name: 'HL Serviços Médicos',
  shortName: 'HL Serviços Médicos',
  tagline: 'Aqui, a sua saúde fica em dia!',
  preventionQuote:
    'Não espere adoecer para procurar um médico. Prevenção é na HL Serviços Médicos.',
  topBarText:
    'Atendemos Planos de Saúde e Particular · Estrada de Xerém, 38 · Xerém, Duque de Caxias - RJ',
  whatsappNumber: '5521999098081',
  whatsappDisplay: '(21) 99909-8081',
  phoneNumber: '552134916777',
  phoneDisplay: '(21) 3491-6777',
  instagramHandle: '@hlservicosmedicos',
  instagramUrl: 'https://www.instagram.com/hlservicosmedicos/',
  address: 'Estrada de Xerém, 38 · Xerém, Duque de Caxias - RJ',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Estrada+de+Xer%C3%A9m,+38,+Xer%C3%A9m,+Duque+de+Caxias+-+RJ',
  locationShort: 'Xerém · Duque de Caxias, RJ',
  followersBadge: '+1,4 mil seguidores no Instagram',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Conheci a HL Serviços Médicos pelo site e gostaria de agendar um atendimento ou consultar convênios.';
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}

export const MARQUEE_ITEMS = [
  'CARDIOLOGIA',
  'CLÍNICA MÉDICA',
  'ULTRASSONOGRAFIA',
  'ELETROCARDIOGRAMA (ECG)',
  'MAPA 24 HORAS',
  'HOLTER 24 HORAS',
  'EXAMES LABORATORIAIS',
  'EXAME TOXICOLÓGICO',
  'ATESTADO ATIVIDADE FÍSICA',
  'ATENDEMOS PLANOS DE SAÚDE',
] as const;

export const SERVICES: readonly MedicalService[] = [
  {
    id: 'cardiologia',
    name: 'Cardiologia',
    category: 'cardiologia',
    categoryLabel: 'Cardiologia & Coração',
    summary:
      'Consultas cardiológicas completas para prevenção, diagnóstico e acompanhamento da saúde do seu coração com atenção individualizada.',
    highlight: 'Especialidade destaque',
    iconKey: 'heart',
  },
  {
    id: 'clinica-medica',
    name: 'Clínica Médica',
    category: 'consultas',
    categoryLabel: 'Consultas',
    summary:
      'Atendimento clínico geral, check-ups anuais, avaliação preventiva e orientação médica contínua para cuidar de você e da sua família.',
    highlight: 'Check-up anual',
    iconKey: 'stethoscope',
  },
  {
    id: 'ultrassonografia',
    name: 'Ultrassonografia',
    category: 'exames',
    categoryLabel: 'Exames & Diagnóstico',
    summary:
      'Exames de imagem com precisão diagnóstica, conforto e agilidade para apoiar decisões médicas com segurança.',
    highlight: 'Diagnóstico por imagem',
    iconKey: 'scan',
  },
  {
    id: 'eletrocardiograma',
    name: 'Eletrocardiograma (ECG)',
    category: 'cardiologia',
    categoryLabel: 'Cardiologia & Coração',
    summary:
      'Avaliação rápida e não invasiva da atividade elétrica do coração, essencial para check-ups, risco cirúrgico e acompanhamento cardiológico.',
    iconKey: 'activity',
  },
  {
    id: 'mapa-24h',
    name: 'MAPA 24 Horas',
    category: 'cardiologia',
    categoryLabel: 'Cardiologia & Coração',
    summary:
      'Monitorização Ambulatorial da Pressão Arterial durante 24 horas para diagnóstico preciso de hipertensão e ajuste de tratamento.',
    iconKey: 'gauge',
  },
  {
    id: 'holter-24h',
    name: 'Holter 24 Horas',
    category: 'cardiologia',
    categoryLabel: 'Cardiologia & Coração',
    summary:
      'Registro contínuo do ritmo cardíaco ao longo do dia e da noite para investigar arritmias, palpitações e sintomas intermitentes.',
    iconKey: 'clock',
  },
  {
    id: 'exames-laboratoriais',
    name: 'Exames Laboratoriais',
    category: 'exames',
    categoryLabel: 'Exames & Diagnóstico',
    summary:
      'Análises clínicas completas de rotina e prevenção, incluindo exames de sangue, perfil metabólico, grupo sanguíneo e fator RH.',
    iconKey: 'flask',
  },
  {
    id: 'exame-toxicologico',
    name: 'Exame Toxicológico',
    category: 'exames',
    categoryLabel: 'Exames & Diagnóstico',
    summary:
      'Coleta ágil e confiável para renovação de CNH (categorias C, D e E), concursos públicos e processos admissionais.',
    iconKey: 'shield',
  },
  {
    id: 'atestado-atividade-fisica',
    name: 'Atestado para Atividade Física',
    category: 'consultas',
    categoryLabel: 'Consultas',
    summary:
      'Avaliação médica criteriosa para prática segura de esportes, academias, escolinhas e retorno às aulas.',
    iconKey: 'clipboard',
  },
] as const;

export const CARE_PILLARS = [
  {
    number: '01',
    title: 'Tudo no mesmo lugar',
    description:
      'Consultas médicas, exames cardiológicos (ECG, MAPA, Holter), ultrassonografia e exames laboratoriais reunidos em Xerém.',
  },
  {
    number: '02',
    title: 'Planos de Saúde e Particular',
    description:
      'Atendimento acessível via convênios médicos e consultas particulares, com confirmação rápida diretamente com nossa recepção.',
  },
  {
    number: '03',
    title: 'Foco real em prevenção',
    description:
      'Acompanhamento contínuo e check-ups periódicos para cuidar da sua saúde antes mesmo dos sintomas aparecerem.',
  },
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'A HL Serviços Médicos atende planos de saúde?',
    answer:
      'Sim! Atendemos planos de saúde e também pacientes particulares. Chame no WhatsApp (21) 99909-8081 ou ligue para (21) 3491-6777 informando seu convênio para confirmar a cobertura do atendimento ou exame desejado.',
  },
  {
    question: 'Como agendar uma consulta ou exame?',
    answer:
      'O agendamento é rápido e direto pelo WhatsApp (21) 99909-8081 ou pelo telefone fixo (21) 3491-6777. Você também pode usar o agendador rápido aqui do site para já enviar sua solicitação organizada.',
  },
  {
    question: 'Preciso de preparo para Ultrassonografia, Exames Laboratoriais ou MAPA/Holter?',
    answer:
      'Alguns exames exigem jejum ou cuidados específicos (como roupas confortáveis para MAPA/Holter ou preparo específico para ultrassonografia). Nossa equipe envia todas as orientações detalhadas no momento da confirmação do seu horário.',
  },
  {
    question: 'Onde fica localizada a clínica?',
    answer:
      'Estamos na Estrada de Xerém, 38 · Xerém, Duque de Caxias - RJ. Você pode abrir a rota exata clicando no botão "Abrir no Google Maps" aqui na página.',
  },
] as const;
