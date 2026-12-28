import { useState, useRef } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  LinearProgress,
  Typography,
  Alert,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import MicRoundedIcon from '@mui/icons-material/MicRounded';
import StopRoundedIcon from '@mui/icons-material/StopRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import RecordVoiceOverRoundedIcon from '@mui/icons-material/RecordVoiceOverRounded';
import speechService from '../../utils/textToSpeech';
import soundEffects from '../../utils/soundEffects';
import { launchConfetti } from '../../utils/confettiFx';

const ROLEPLAY_SCENARIOS = [
  {
    id: 'airport',
    emoji: '✈️',
    level: 'A1–A2',
    accent: '#0284c7',
    title: 'Aeroporto & Imigração',
    partnerName: 'Officer Emma',
    partnerRole: 'Agente de Imigração',
    desc: 'Passe pelo check-in e responda às perguntas clássicas da imigração sem travar.',
    turns: [
      {
        npc: 'Good morning! May I see your passport and boarding pass, please?',
        npcPt: 'Bom dia! Posso ver seu passaporte e cartão de embarque, por favor?',
        options: [
          { en: 'Good morning! Here is my passport and boarding pass.', pt: 'Bom dia! Aqui está meu passaporte e cartão de embarque.' },
          { en: 'Sure, here you go. I am flying to London.', pt: 'Claro, aqui está. Estou voando para Londres.' },
        ],
      },
      {
        npc: 'Thank you. What is the purpose of your visit?',
        npcPt: 'Obrigado(a). Qual é o motivo da sua viagem?',
        options: [
          { en: 'I am here on vacation for ten days.', pt: 'Estou aqui de férias por dez dias.' },
          { en: 'I am here for a business conference.', pt: 'Estou aqui para uma conferência de negócios.' },
        ],
      },
      {
        npc: 'Where are you going to stay during your trip?',
        npcPt: 'Onde você vai ficar hospedado durante a viagem?',
        options: [
          { en: 'I am staying at a hotel near the city center.', pt: 'Vou ficar em um hotel perto do centro da cidade.' },
          { en: 'I am staying with a friend downtown.', pt: 'Vou ficar na casa de um amigo no centro.' },
        ],
      },
      {
        npc: 'Everything looks great. Welcome and enjoy your stay!',
        npcPt: 'Tudo certo. Bem-vindo(a) e aproveite sua estadia!',
        options: [
          { en: 'Thank you very much! Have a nice day.', pt: 'Muito obrigado(a)! Tenha um ótimo dia.' },
          { en: 'Thanks a lot! I am very excited to be here.', pt: 'Muito obrigado(a)! Estou muito animado(a) de estar aqui.' },
        ],
      },
    ],
  },
  {
    id: 'restaurant',
    emoji: '🍽️',
    level: 'A1–A2',
    accent: '#ea580c',
    title: 'Pedindo no Restaurante',
    partnerName: 'Lucas',
    partnerRole: 'Garçom',
    desc: 'Peça mesa, escolha o prato, pergunte sobre bebidas e feche a conta naturalmente.',
    turns: [
      {
        npc: 'Welcome! Do you have a reservation, or is it a table for one?',
        npcPt: 'Bem-vindo(a)! Você tem reserva ou é uma mesa para uma pessoa?',
        options: [
          { en: 'Hi! A table for two, please. No reservation.', pt: 'Oi! Uma mesa para dois, por favor. Sem reserva.' },
          { en: 'Hello! Yes, I have a reservation under my name.', pt: 'Olá! Sim, tenho uma reserva no meu nome.' },
        ],
      },
      {
        npc: 'Right this way. Can I start you off with something to drink?',
        npcPt: 'Por aqui. Posso começar trazendo algo para beber?',
        options: [
          { en: 'I would like a glass of sparkling water with lemon, please.', pt: 'Eu gostaria de um copo de água com gás e limão, por favor.' },
          { en: 'Could I have an orange juice, please?', pt: 'Poderia me trazer um suco de laranja, por favor?' },
        ],
      },
      {
        npc: 'Great choice! Are you ready to order your main course?',
        npcPt: 'Ótima escolha! Já está pronto(a) para pedir o prato principal?',
        options: [
          { en: 'Yes, I will have the grilled chicken with salad, please.', pt: 'Sim, vou querer o frango grelhado com salada, por favor.' },
          { en: 'Yes, could I get the pasta without cheese, please?', pt: 'Sim, poderia me trazer a massa sem queijo, por favor?' },
        ],
      },
      {
        npc: 'How was everything? Would you like the check now?',
        npcPt: 'Como estava tudo? Gostaria da conta agora?',
        options: [
          { en: 'Everything was delicious! Yes, could we have the check, please?', pt: 'Estava tudo delicioso! Sim, podemos pedir a conta, por favor?' },
          { en: 'It was amazing, thank you! Can I pay by credit card?', pt: 'Estava incrível, obrigado(a)! Posso pagar com cartão de crédito?' },
        ],
      },
    ],
  },
  {
    id: 'hotel',
    emoji: '🏨',
    level: 'A2–B1',
    accent: '#10b981',
    title: 'Check-in no Hotel',
    partnerName: 'Sarah',
    partnerRole: 'Recepcionista',
    desc: 'Confirme sua reserva, pergunte sobre Wi-Fi, café da manhã e horário do check-out.',
    turns: [
      {
        npc: 'Good evening! Welcome to Horizon Hotel. How can I help you?',
        npcPt: 'Boa noite! Bem-vindo(a) ao Horizon Hotel. Como posso ajudar?',
        options: [
          { en: 'Good evening! I would like to check in, please. I have a reservation.', pt: 'Boa noite! Gostaria de fazer o check-in, por favor. Tenho uma reserva.' },
          { en: 'Hello! I booked a room online for three nights.', pt: 'Olá! Reservei um quarto online para três noites.' },
        ],
      },
      {
        npc: 'I found your reservation! Here is your key card for room 408.',
        npcPt: 'Encontrei sua reserva! Aqui está seu cartão-chave do quarto 408.',
        options: [
          { en: 'Thank you! What time is breakfast served?', pt: 'Obrigado(a)! Que horas é servido o café da manhã?' },
          { en: 'Thanks! Is breakfast included in my stay?', pt: 'Obrigado(a)! O café da manhã está incluído na estadia?' },
        ],
      },
      {
        npc: 'Breakfast is included from 7 to 10 AM on the first floor. Anything else?',
        npcPt: 'O café está incluído das 7h às 10h no primeiro andar. Mais alguma coisa?',
        options: [
          { en: 'Could you tell me the Wi-Fi password and check-out time?', pt: 'Poderia me dizer a senha do Wi-Fi e o horário do check-out?' },
          { en: 'Is there an elevator nearby? My luggage is quite heavy.', pt: 'Tem um elevador por perto? Minha mala está bem pesada.' },
        ],
      },
    ],
  },
  {
    id: 'interview',
    emoji: '💼',
    level: 'B1–B2',
    accent: '#4f46e5',
    title: 'Entrevista de Emprego',
    partnerName: 'Daniel',
    partnerRole: 'Recrutador Internacional',
    desc: 'Apresente sua trajetória, fale sobre seus pontos fortes e responda sobre trabalho em equipe.',
    turns: [
      {
        npc: 'Thanks for joining today! Could you briefly tell me about yourself?',
        npcPt: 'Obrigado por participar hoje! Poderia falar brevemente sobre você?',
        options: [
          { en: 'Thank you for having me. I have over five years of experience and love solving complex problems.', pt: 'Obrigado pelo convite. Tenho mais de cinco anos de experiência e adoro resolver problemas complexos.' },
          { en: 'It is a pleasure to be here. I am a dedicated professional focused on continuous learning and results.', pt: 'É um prazer estar aqui. Sou um profissional dedicado, focado em aprendizado contínuo e resultados.' },
        ],
      },
      {
        npc: 'What would you say is your biggest strength at work?',
        npcPt: 'Qual você diria que é o seu maior ponto forte no trabalho?',
        options: [
          { en: 'I stay calm under pressure and communicate clearly with my team.', pt: 'Mantenho a calma sob pressão e me comunico com clareza com minha equipe.' },
          { en: 'I learn new tools quickly and always take ownership of my tasks.', pt: 'Aprendo novas ferramentas rapidamente e sempre assumo responsabilidade pelas minhas tarefas.' },
        ],
      },
      {
        npc: 'Why are you interested in working with an international team?',
        npcPt: 'Por que você tem interesse em trabalhar com uma equipe internacional?',
        options: [
          { en: 'I enjoy collaborating with diverse cultures and growing my global career.', pt: 'Gosto de colaborar com culturas diversas e desenvolver minha carreira global.' },
          { en: 'I want to contribute to high-impact projects and challenge myself every day.', pt: 'Quero contribuir em projetos de alto impacto e me desafiar todos os dias.' },
        ],
      },
      {
        npc: 'Great answers! Do you have any questions for us?',
        npcPt: 'Ótimas respostas! Você tem alguma pergunta para nós?',
        options: [
          { en: 'Yes! What does a typical week look like for someone in this role?', pt: 'Sim! Como é uma semana típica para quem ocupa essa vaga?' },
          { en: 'Yes, what are the next steps in the hiring process?', pt: 'Sim, quais são os próximos passos do processo seletivo?' },
        ],
      },
    ],
  },
  {
    id: 'coffee',
    emoji: '☕',
    level: 'A1–B1',
    accent: '#7c3aed',
    title: 'Fazendo Amigos no Café',
    partnerName: 'Maya',
    partnerRole: 'Colega Internacional',
    desc: 'Puxe assunto de forma natural, fale sobre hobbies, cidade e planos para o fim de semana.',
    turns: [
      {
        npc: 'Hey! Mind if I sit here? The coffee shop is super busy today!',
        npcPt: 'Oi! Se importa se eu sentar aqui? A cafeteria está super cheia hoje!',
        options: [
          { en: 'Not at all, please sit down! It really is packed today.', pt: 'De jeito nenhum, pode sentar! Está realmente lotado hoje.' },
          { en: 'Go right ahead! By the way, their iced coffee is amazing.', pt: 'Fique à vontade! Aliás, o café gelado deles é incrível.' },
        ],
      },
      {
        npc: 'Thanks! I am Maya. Are you from around here?',
        npcPt: 'Obrigada! Eu sou a Maya. Você é daqui mesmo?',
        options: [
          { en: 'Nice to meet you, Maya! I am from Brazil, and I love traveling.', pt: 'Prazer em te conhecer, Maya! Sou do Brasil e amo viajar.' },
          { en: 'Hi Maya! Yes, I live nearby. What about you?', pt: 'Oi Maya! Sim, moro aqui perto. E você?' },
        ],
      },
      {
        npc: 'That is awesome! What do you usually like to do on weekends?',
        npcPt: 'Que legal! O que você costuma gostar de fazer nos fins de semana?',
        options: [
          { en: 'I usually go to the beach, watch movies, or hang out with friends.', pt: 'Costumo ir à praia, assistir filmes ou sair com amigos.' },
          { en: 'I love trying new restaurants, listening to music, and relaxing.', pt: 'Adoro experimentar novos restaurantes, ouvir música e relaxar.' },
        ],
      },
    ],
  },
  {
    id: 'doctor',
    emoji: '🩺',
    level: 'A2–B1',
    accent: '#dc2626',
    title: 'Emergência / Farmácia',
    partnerName: 'Dr. Carter',
    partnerRole: 'Médico / Farmacêutico',
    desc: 'Explique sintomas simples, alergias e entenda orientações básicas em viagem.',
    turns: [
      {
        npc: 'Hello, what seems to be the problem today?',
        npcPt: 'Olá, qual parece ser o problema hoje?',
        options: [
          { en: 'Hi doctor, I have had a sore throat and a headache since yesterday.', pt: 'Oi doutor, estou com dor de garganta e dor de cabeça desde ontem.' },
          { en: 'Hello, I am feeling dizzy and I think I have a mild fever.', pt: 'Olá, estou me sentindo tonto(a) e acho que estou com febre leve.' },
        ],
      },
      {
        npc: 'I see. Do you have any allergies to medication?',
        npcPt: 'Entendi. Você tem alguma alergia a medicamentos?',
        options: [
          { en: 'No, I do not have any known allergies.', pt: 'Não, não tenho nenhuma alergia conhecida.' },
          { en: 'Yes, I am allergic to penicillin.', pt: 'Sim, sou alérgico(a) a penicilina.' },
        ],
      },
      {
        npc: 'Okay, get plenty of rest, drink lots of water, and take this twice a day.',
        npcPt: 'Certo, descanse bastante, beba muita água e tome isto duas vezes ao dia.',
        options: [
          { en: 'Thank you so much! Should I take it after meals?', pt: 'Muito obrigado(a)! Devo tomar após as refeições?' },
          { en: 'Got it, thank you for your help!', pt: 'Entendido, obrigado(a) pela ajuda!' },
        ],
      },
    ],
  },
  {
    id: 'shopping',
    emoji: '🛍️',
    level: 'A1–A2',
    accent: '#db2777',
    title: 'Loja de Roupas & Compras',
    partnerName: 'Chloe',
    partnerRole: 'Vendedora',
    desc: 'Pergunte tamanhos, cores, onde fica o provador e como pagar no caixa.',
    turns: [
      {
        npc: 'Hi there! Welcome to our store. Are you looking for anything specific today?',
        npcPt: 'Olá! Bem-vindo(a) à nossa loja. Está procurando algo específico hoje?',
        options: [
          { en: 'Hi! I am looking for a casual jacket in medium.', pt: 'Oi! Estou procurando uma jaqueta casual tamanho M.' },
          { en: 'Hello! Just browsing for now, thank you.', pt: 'Olá! Só dando uma olhada por enquanto, obrigado(a).' },
        ],
      },
      {
        npc: 'We have this model in black and navy blue. Would you like to try it on?',
        npcPt: 'Temos este modelo em preto e azul-marinho. Gostaria de experimentar?',
        options: [
          { en: 'Yes, please! Where are the fitting rooms?', pt: 'Sim, por favor! Onde ficam os provadores?' },
          { en: 'Sure! Do you also have it in a larger size?', pt: 'Claro! Vocês também têm num tamanho maior?' },
        ],
      },
      {
        npc: 'The fitting rooms are right at the back. How did it fit?',
        npcPt: 'Os provadores ficam logo ali atrás. Como ficou?',
        options: [
          { en: 'It fits perfectly! How much is it?', pt: 'Ficou perfeito! Quanto custa?' },
          { en: 'It is a bit tight. Could I try the large size?', pt: 'Ficou um pouco apertado. Posso provar o G?' },
        ],
      },
      {
        npc: 'It is 49 dollars, and it is 20% off today. Cash or card?',
        npcPt: 'Custa 49 dólares e está com 20% de desconto hoje. Dinheiro ou cartão?',
        options: [
          { en: 'Awesome! I will pay by credit card, please.', pt: 'Incrível! Vou pagar no cartão de crédito, por favor.' },
          { en: 'Great! I will pay in cash. Can I have a bag, please?', pt: 'Ótimo! Vou pagar em dinheiro. Pode me dar uma sacola, por favor?' },
        ],
      },
    ],
  },
  {
    id: 'directions',
    emoji: '🚕',
    level: 'A1–A2',
    accent: '#f59e0b',
    title: 'Táxi, Uber & Direções',
    partnerName: 'Mark',
    partnerRole: 'Motorista',
    desc: 'Confirme o destino, pergunte sobre trânsito e combine onde descer.',
    turns: [
      {
        npc: 'Hi! Are you going to Central Station?',
        npcPt: 'Oi! Você vai para a Estação Central?',
        options: [
          { en: 'Yes, that is right! How long will it take to get there?', pt: 'Sim, isso mesmo! Quanto tempo vai levar para chegar lá?' },
          { en: 'Yes, please. I am in a little bit of a hurry.', pt: 'Sim, por favor. Estou com um pouquinho de pressa.' },
        ],
      },
      {
        npc: 'Traffic is pretty light right now, so about fifteen minutes. Is the AC okay?',
        npcPt: 'O trânsito está bem tranquilo agora, uns quinze minutos. O ar-condicionado está bom?',
        options: [
          { en: 'Yes, the temperature is perfect, thank you!', pt: 'Sim, a temperatura está perfeita, obrigado(a)!' },
          { en: 'Could you turn it up just a little bit, please?', pt: 'Poderia aumentar só um pouquinho, por favor?' },
        ],
      },
      {
        npc: 'We are almost there. Would you like me to drop you off at the main entrance?',
        npcPt: 'Estamos quase chegando. Quer que eu te deixe na entrada principal?',
        options: [
          { en: 'Yes, right by the main entrance is great. Thank you!', pt: 'Sim, bem na entrada principal está ótimo. Obrigado(a)!' },
          { en: 'You can stop right here on the corner. Have a great day!', pt: 'Pode parar bem aqui na esquina. Tenha um ótimo dia!' },
        ],
      },
    ],
  },
  {
    id: 'cinema',
    emoji: '🎬',
    level: 'A1–A2',
    accent: '#8b5cf6',
    title: 'Cinema & Entretenimento',
    partnerName: 'Hannah',
    partnerRole: 'Atendente do Cinema',
    desc: 'Compre ingressos, escolha assentos, peça pipoca e converse sobre filmes.',
    turns: [
      {
        npc: 'Hello! Which movie and showtime would you like tickets for?',
        npcPt: 'Olá! Para qual filme e sessão você gostaria dos ingressos?',
        options: [
          { en: 'Two tickets for the 7:30 PM action movie, please.', pt: 'Dois ingressos para o filme de ação das 19h30, por favor.' },
          { en: 'One ticket for the next comedy movie, please.', pt: 'Um ingresso para o próximo filme de comédia, por favor.' },
        ],
      },
      {
        npc: 'Sure! Where would you like to sit? The middle rows are still available.',
        npcPt: 'Claro! Onde gostaria de sentar? As fileiras do meio ainda estão livres.',
        options: [
          { en: 'Two seats right in the middle, please.', pt: 'Dois assentos bem no meio, por favor.' },
          { en: 'Near the back row is great for me.', pt: 'Perto da fileira de trás está ótimo para mim.' },
        ],
      },
      {
        npc: 'Would you like to add popcorn or a drink combo?',
        npcPt: 'Gostaria de adicionar pipoca ou um combo com bebida?',
        options: [
          { en: 'Yes, one large buttered popcorn and two sodas, please.', pt: 'Sim, uma pipoca grande com manteiga e dois refrigerantes, por favor.' },
          { en: 'No thanks, just the tickets today.', pt: 'Não, obrigado(a), só os ingressos hoje.' },
        ],
      },
    ],
  },
  {
    id: 'appointment',
    emoji: '📞',
    level: 'A2–B1',
    accent: '#0891b2',
    title: 'Agendamento por Telefone',
    partnerName: 'Claire',
    partnerRole: 'Recepcionista da Clínica',
    desc: 'Marque, remarque e confirme um horário por telefone com naturalidade.',
    turns: [
      {
        npc: 'Good afternoon, Bright Smile Clinic, Claire speaking. How can I help you?',
        npcPt: 'Boa tarde, Clínica Bright Smile, aqui é a Claire. Como posso ajudar?',
        options: [
          { en: 'Hi Claire, I would like to schedule a check-up for next week.', pt: 'Oi Claire, gostaria de agendar uma consulta para a semana que vem.' },
          { en: 'Hello! I need to reschedule my appointment from Tuesday to Thursday.', pt: 'Olá! Preciso remarcar minha consulta de terça para quinta-feira.' },
        ],
      },
      {
        npc: 'Of course! We have an opening on Thursday at 10 AM or 3:30 PM. Which works better?',
        npcPt: 'Claro! Temos vaga na quinta às 10h ou às 15h30. Qual fica melhor?',
        options: [
          { en: 'Thursday at 3:30 PM works great for me.', pt: 'Quinta às 15h30 fica ótimo para mim.' },
          { en: '10 AM is much better, thank you!', pt: '10h da manhã é muito melhor, obrigado(a)!' },
        ],
      },
      {
        npc: 'Perfect, you are all set! Could you please arrive ten minutes early?',
        npcPt: 'Perfeito, está agendado! Poderia chegar dez minutos mais cedo?',
        options: [
          { en: 'No problem, I will be there early. Thanks a lot!', pt: 'Sem problema, chego cedo. Muito obrigado(a)!' },
          { en: 'Sure thing! Do I need to bring any documents?', pt: 'Com certeza! Preciso levar algum documento?' },
        ],
      },
    ],
  },
  {
    id: 'airbnb',
    emoji: '🏠',
    level: 'A2–B1',
    accent: '#059669',
    title: 'Check-in no Airbnb / Aluguel',
    partnerName: 'Oliver',
    partnerRole: 'Anfitrião',
    desc: 'Combine a entrega das chaves, regras da casa e dicas da vizinhança.',
    turns: [
      {
        npc: 'Welcome to the apartment! Did you have any trouble finding the building?',
        npcPt: 'Bem-vindo(a) ao apartamento! Teve alguma dificuldade para achar o prédio?',
        options: [
          { en: 'Not at all, your directions were super clear! The place looks lovely.', pt: 'Nenhuma, suas instruções foram super claras! O lugar é lindo.' },
          { en: 'It took a minute, but the street is really quiet and nice.', pt: 'Levou um minutinho, mas a rua é muito tranquila e agradável.' },
        ],
      },
      {
        npc: 'I am glad you like it! Feel free to ask if you have any questions about the house.',
        npcPt: 'Que bom que gostou! Fique à vontade para perguntar qualquer coisa sobre a casa.',
        options: [
          { en: 'Where can I find the Wi-Fi password and extra towels?', pt: 'Onde posso encontrar a senha do Wi-Fi e toalhas extras?' },
          { en: 'Is there a grocery store or bakery within walking distance?', pt: 'Tem algum mercado ou padaria perto para ir a pé?' },
        ],
      },
      {
        npc: 'Everything is written on the welcome card on the table, and there is a great bakery two blocks away.',
        npcPt: 'Está tudo anotado no cartão de boas-vindas na mesa, e tem uma ótima padaria a duas quadras.',
        options: [
          { en: 'That is super helpful, thank you so much Oliver!', pt: 'Isso ajuda demais, muito obrigado(a), Oliver!' },
          { en: 'Awesome! And when check-out comes, should I leave the keys inside?', pt: 'Show! E na hora do check-out, devo deixar as chaves dentro?' },
        ],
      },
    ],
  },
  {
    id: 'return_item',
    emoji: '📦',
    level: 'B1–B2',
    accent: '#e11d48',
    title: 'Troca & Reclamação Educada',
    partnerName: 'Rachel',
    partnerRole: 'Atendimento ao Cliente',
    desc: 'Explique um problema com um pedido e peça troca ou reembolso com educação.',
    turns: [
      {
        npc: 'Hello, Customer Support! How can I assist you today?',
        npcPt: 'Olá, Atendimento ao Cliente! Como posso ajudar hoje?',
        options: [
          { en: 'Hi! I bought these headphones yesterday, but the left side is not working.', pt: 'Oi! Comprei este fone ontem, mas o lado esquerdo não está funcionando.' },
          { en: 'Hello, I received the wrong size in my online order and would like to exchange it.', pt: 'Olá, recebi o tamanho errado no meu pedido online e gostaria de trocar.' },
        ],
      },
      {
        npc: 'I am really sorry about that! Do you have your receipt or order number?',
        npcPt: 'Sinto muito por isso! Você tem a nota fiscal ou o número do pedido?',
        options: [
          { en: 'Yes, here is the receipt on my phone. Could I get a replacement?', pt: 'Sim, aqui está a nota no meu celular. Poderia trocar por um novo?' },
          { en: 'Yes, I have it right here. Would it be possible to get a full refund?', pt: 'Sim, está bem aqui. Seria possível receber o reembolso total?' },
        ],
      },
      {
        npc: 'Absolutely! I can process that right away for you. Is there anything else I can help with?',
        npcPt: 'Com certeza! Posso processar isso agora mesmo. Posso ajudar com mais alguma coisa?',
        options: [
          { en: 'No, that solves everything. Thank you for being so helpful!', pt: 'Não, isso resolve tudo. Obrigado(a) por ajudar tão bem!' },
          { en: 'Just one question: how many business days does the refund take?', pt: 'Só uma dúvida: quantos dias úteis leva o reembolso?' },
        ],
      },
    ],
  },
  {
    id: 'networking',
    emoji: '🤝',
    level: 'B1–B2',
    accent: '#2563eb',
    title: 'Networking em Evento Global',
    partnerName: 'Alex',
    partnerRole: 'Tech Lead de Londres',
    desc: 'Quebre o gelo em conferências, fale do seu trabalho e troque contatos.',
    turns: [
      {
        npc: 'Hey! What did you think of that keynote talk? Pretty inspiring, right?',
        npcPt: 'Oi! O que você achou daquela palestra principal? Bem inspiradora, né?',
        options: [
          { en: 'It was fantastic! I really liked the part about building scalable products.', pt: 'Foi fantástica! Gostei muito da parte sobre construir produtos escaláveis.' },
          { en: 'Totally agree! By the way, I am visiting from Brazil. What do you do?', pt: 'Concordo totalmente! Aliás, estou vindo do Brasil. Com o que você trabalha?' },
        ],
      },
      {
        npc: 'Nice to meet you! I lead a remote team in London. Are you working on any exciting projects right now?',
        npcPt: 'Prazer! Lidero um time remoto em Londres. Você está trabalhando em algum projeto legal agora?',
        options: [
          { en: 'Yes! I have been focusing on cloud architecture and modern web platforms.', pt: 'Sim! Tenho focado em arquitetura em nuvem e plataformas web modernas.' },
          { en: 'Definitely! I am currently expanding my portfolio and exploring international opportunities.', pt: 'Com certeza! Estou expandindo meu portfólio e explorando oportunidades internacionais.' },
        ],
      },
      {
        npc: 'That sounds great! Let us connect on LinkedIn so we can keep in touch.',
        npcPt: 'Parece ótimo! Vamos nos conectar no LinkedIn para manter contato.',
        options: [
          { en: 'I would love that! Here is my LinkedIn QR code.', pt: 'Adoraria! Aqui está o QR code do meu LinkedIn.' },
          { en: 'Sounds like a plan! It was a pleasure talking to you, Alex.', pt: 'Combinado! Foi um prazer conversar com você, Alex.' },
        ],
      },
    ],
  },
  {
    id: 'team_meeting',
    emoji: '📊',
    level: 'B1–B2',
    accent: '#0d9488',
    title: 'Reunião de Equipe (Daily / Update)',
    partnerName: 'Sophia',
    partnerRole: 'Gerente de Projeto',
    desc: 'Apresente seu status, reporte um bloqueio e combine prazos em reunião.',
    turns: [
      {
        npc: 'Morning everyone! Could you share a quick update on your tasks for this sprint?',
        npcPt: 'Bom dia pessoal! Poderia compartilhar uma atualização rápida das suas tarefas nesta sprint?',
        options: [
          { en: 'Morning! Yesterday I finished the main deliverable, and today I am running final tests.', pt: 'Bom dia! Ontem terminei a entrega principal e hoje estou rodando os testes finais.' },
          { en: 'Hi Sophia! I made good progress, though I hit a small blocker that I would like to discuss.', pt: 'Oi Sophia! Avancei bem, mas encontrei um pequeno bloqueio que gostaria de discutir.' },
        ],
      },
      {
        npc: 'Thanks for flagging that early! What do you need from the team to move forward?',
        npcPt: 'Obrigado por avisar cedo! Do que você precisa do time para avançar?',
        options: [
          { en: 'If someone can review my changes this afternoon, we will stay right on schedule.', pt: 'Se alguém puder revisar minhas alterações hoje à tarde, ficaremos exatamente no prazo.' },
          { en: 'I just need quick alignment on the final requirements before shipping to production.', pt: 'Só preciso de um alinhamento rápido nos requisitos finais antes de subir para produção.' },
        ],
      },
      {
        npc: 'Got it, I will sync with you right after this call. Anything else to add?',
        npcPt: 'Entendido, vou alinhar com você logo após esta chamada. Mais alguma coisa?',
        options: [
          { en: 'That is all from my side. Thanks everyone!', pt: 'Da minha parte é isso. Obrigado(a) pessoal!' },
          { en: 'No blockers left — we are on track for Friday!', pt: 'Sem mais bloqueios — estamos no ritmo para sexta-feira!' },
        ],
      },
    ],
  },
  {
    id: 'flight_delay',
    emoji: '🛫',
    level: 'B1–B2',
    accent: '#ea580c',
    title: 'Voo Atrasado & Bagagem Perdida',
    partnerName: 'Agent Liam',
    partnerRole: 'Companhia Aérea',
    desc: 'Resolva um imprevisto real de viagem: remarque conexão e rastreie sua mala.',
    turns: [
      {
        npc: 'Next in line, please! How can I help you today?',
        npcPt: 'Próximo da fila, por favor! Como posso ajudar hoje?',
        options: [
          { en: 'Hi, my flight was delayed and I am going to miss my connecting flight to Madrid.', pt: 'Oi, meu voo atrasou e eu vou perder minha conexão para Madri.' },
          { en: 'Hello, my suitcase did not arrive at baggage claim. Here is my luggage tag.', pt: 'Olá, minha mala não chegou na esteira. Aqui está a etiqueta da bagagem.' },
        ],
      },
      {
        npc: 'Let me check the system right away. I can rebook you on the next flight at 6:40 PM at no extra cost.',
        npcPt: 'Deixe-me checar o sistema agora mesmo. Posso remarcar você no próximo voo às 18h40 sem custo extra.',
        options: [
          { en: 'Thank you! Will my checked luggage be transferred automatically?', pt: 'Obrigado(a)! Minha mala despachada será transferida automaticamente?' },
          { en: 'That works, thanks! Am I eligible for a meal voucher while I wait?', pt: 'Serve sim, obrigado(a)! Tenho direito a um voucher de alimentação enquanto espero?' },
        ],
      },
      {
        npc: 'Yes, everything is covered and here is your updated boarding pass and meal voucher.',
        npcPt: 'Sim, está tudo coberto e aqui está seu novo cartão de embarque e voucher de alimentação.',
        options: [
          { en: 'I really appreciate your help. Thank you very much!', pt: 'Agradeço muito sua ajuda. Muito obrigado(a)!' },
          { en: 'Great, thanks for sorting that out so quickly!', pt: 'Ótimo, obrigado(a) por resolver tão rápido!' },
        ],
      },
    ],
  },
  {
    id: 'pitch',
    emoji: '💡',
    level: 'C1–C2',
    accent: '#4f46e5',
    title: 'Apresentando uma Ideia / Pitch',
    partnerName: 'Victoria',
    partnerRole: 'Diretora Executiva',
    desc: 'Defenda uma proposta estratégica, responda objeções e mostre retorno claro.',
    turns: [
      {
        npc: 'We have five minutes before the board meeting. Give me the core value of your proposal.',
        npcPt: 'Temos cinco minutos antes da reunião da diretoria. Me dê o valor central da sua proposta.',
        options: [
          { en: 'In short, automating this workflow cuts operating costs by 40% while eliminating manual bottlenecks.', pt: 'Em resumo, automatizar este fluxo corta 40% dos custos operacionais e elimina gargalos manuais.' },
          { en: 'Our proposal unlocks a recurring revenue stream with minimal upfront risk and a three-month payback.', pt: 'Nossa proposta destrava uma receita recorrente com risco inicial mínimo e retorno em três meses.' },
        ],
      },
      {
        npc: 'Interesting numbers. What is the biggest risk, and how do we mitigate it?',
        npcPt: 'Números interessantes. Qual é o maior risco e como mitigamos isso?',
        options: [
          { en: 'The main risk is user adoption, so we designed a phased rollout with measurable weekly milestones.', pt: 'O principal risco é a adoção dos usuários, então desenhamos um lançamento em fases com metas semanais.' },
          { en: 'Integration complexity is the key risk, which we mitigate by running a shadow pilot before full cutover.', pt: 'A complexidade de integração é o risco-chave, que mitigamos rodando um piloto paralelo antes da virada.' },
        ],
      },
      {
        npc: 'Solid plan. Send me the one-pager and I will sponsor it with the board.',
        npcPt: 'Plano sólido. Me mande o resumo de uma página e eu vou patrocinar junto à diretoria.',
        options: [
          { en: 'You will have it in your inbox within the hour. Thank you for the support, Victoria!', pt: 'Estará na sua caixa de entrada dentro de uma hora. Obrigado(a) pelo apoio, Victoria!' },
          { en: 'Will do! I appreciate your sponsorship and feedback.', pt: 'Pode deixar! Agradeço muito seu patrocínio e feedback.' },
        ],
      },
    ],
  },
  {
    id: 'negotiation',
    emoji: '⚖️',
    level: 'C1–C2',
    accent: '#b45309',
    title: 'Negociação de Salário / Contrato',
    partnerName: 'Marcus',
    partnerRole: 'Head de Contratação',
    desc: 'Negocie remuneração, escopo e benefícios em inglês com postura executiva.',
    turns: [
      {
        npc: 'We are thrilled to extend you an offer! Have you had a chance to review the compensation package?',
        npcPt: 'Estamos muito felizes em fazer uma proposta! Você teve chance de revisar o pacote de remuneração?',
        options: [
          { en: 'Thank you so much — I am genuinely excited about the role. I would love to discuss the base salary.', pt: 'Muito obrigado(a) — estou realmente empolgado(a) com a vaga. Gostaria de conversar sobre o salário base.' },
          { en: 'I really appreciate the offer! Based on my experience and market benchmarks, I was expecting a slightly higher range.', pt: 'Agradeço muito a proposta! Com base na minha experiência e no mercado, eu esperava uma faixa um pouco acima.' },
        ],
      },
      {
        npc: 'That is fair. What figure would make you feel completely comfortable moving forward?',
        npcPt: 'Justo. Qual valor deixaria você totalmente confortável para seguirmos em frente?',
        options: [
          { en: 'If we can meet at 10% above the initial offer, I am ready to sign immediately.', pt: 'Se conseguirmos fechar 10% acima da oferta inicial, estou pronto(a) para assinar imediatamente.' },
          { en: 'If the base is fixed, perhaps we could explore a sign-on bonus or a six-month performance review.', pt: 'Se o salário base for fixo, talvez possamos explorar um bônus de entrada ou revisão em seis meses.' },
        ],
      },
      {
        npc: 'I appreciate your transparency. Let me get approval and send you the revised offer tomorrow.',
        npcPt: 'Agradeço sua transparência. Vou buscar aprovação e te envio a proposta revisada amanhã.',
        options: [
          { en: 'Thank you, Marcus. I look forward to finalizing everything and joining the team!', pt: 'Obrigado(a), Marcus. Mal posso esperar para finalizar tudo e entrar no time!' },
          { en: 'Sounds great! I truly appreciate your flexibility.', pt: 'Perfeito! Agradeço muito sua flexibilidade.' },
        ],
      },
    ],
  },
  {
    id: 'debate',
    emoji: '🌍',
    level: 'C1–C2',
    accent: '#7c3aed',
    title: 'Debate: IA & Trabalho Remoto',
    partnerName: 'Elena',
    partnerRole: 'Painelista Internacional',
    desc: 'Expresse opiniões complexas, concorde parcialmente e contra-argumente com elegância.',
    turns: [
      {
        npc: 'Some leaders argue that remote work weakens team culture. Where do you stand on this?',
        npcPt: 'Alguns líderes argumentam que o trabalho remoto enfraquece a cultura do time. Qual é a sua posição?',
        options: [
          { en: 'While I see their point, strong culture comes from clear communication and trust rather than physical presence.', pt: 'Embora eu entenda o ponto deles, cultura forte vem de comunicação clara e confiança, não de presença física.' },
          { en: 'That is a fair concern, yet hybrid models and intentional rituals can actually strengthen collaboration.', pt: 'É uma preocupação justa, porém modelos híbridos e rituais intencionais podem até fortalecer a colaboração.' },
        ],
      },
      {
        npc: 'And what about AI? Do you think it replaces creativity or amplifies it?',
        npcPt: 'E quanto à IA? Você acha que ela substitui a criatividade ou a amplifica?',
        options: [
          { en: 'I believe it amplifies human judgment — it removes repetitive work so people can focus on strategy.', pt: 'Acredito que amplifica o julgamento humano — remove o trabalho repetitivo para focarmos em estratégia.' },
          { en: 'It depends on how we use it; without critical thinking, automation alone can produce generic results.', pt: 'Depende de como usamos; sem pensamento crítico, a automação sozinha pode gerar resultados genéricos.' },
        ],
      },
      {
        npc: 'That is a nuanced perspective. Thanks for bringing such thoughtful insights to the discussion!',
        npcPt: 'Essa é uma perspectiva cheia de nuances. Obrigado(a) por trazer insights tão profundos!',
        options: [
          { en: 'Thank you, Elena — it has been a truly engaging conversation!', pt: 'Obrigado(a), Elena — foi uma conversa realmente envolvente!' },
          { en: 'My pleasure! Always great to exchange perspectives on the future of work.', pt: 'O prazer é meu! Sempre ótimo trocar perspectivas sobre o futuro do trabalho.' },
        ],
      },
    ],
  },
];

function calcSpeechMatch(spoken = '', target = '') {
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9'\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  const tWords = norm(target);
  const sSet = new Set(norm(spoken));
  if (tWords.length === 0) return 100;
  const hits = tWords.filter((w) => sSet.has(w)).length;
  return Math.round((hits / tWords.length) * 100);
}

export default function ConversationRoleplay({ userId, onScenarioComplete }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(`wise_roleplay_done_${userId || 'guest'}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeScenario, setActiveScenario] = useState(null);
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [turnIdx, setTurnIdx] = useState(0);
  const [messages, setMessages] = useState([]);
  const [selectedOptIdx, setSelectedOptIdx] = useState(0);
  const [showTranslations, setShowTranslations] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState('');
  const [scores, setScores] = useState([]);
  const [finished, setFinished] = useState(false);

  const recognitionRef = useRef(null);

  const startScenario = (scenario) => {
    setActiveScenario(scenario);
    setTurnIdx(0);
    setSelectedOptIdx(0);
    setScores([]);
    setFinished(false);
    setMicError('');
    const firstTurn = scenario.turns[0];
    setMessages([{ sender: 'npc', text: firstTurn.npc, pt: firstTurn.npcPt }]);
    speechService.speak(firstTurn.npc, 0.85);
  };

  const advanceTurn = (chosenText, chosenPt, speechScore = 100, spokenTranscript = null) => {
    const newScores = [...scores, speechScore];
    setScores(newScores);

    const updatedMsgs = [
      ...messages,
      {
        sender: 'user',
        text: spokenTranscript || chosenText,
        pt: chosenPt,
        score: speechScore,
      },
    ];

    const nextIdx = turnIdx + 1;
    if (nextIdx < activeScenario.turns.length) {
      const nextTurn = activeScenario.turns[nextIdx];
      setMessages([...updatedMsgs, { sender: 'npc', text: nextTurn.npc, pt: nextTurn.npcPt }]);
      setTurnIdx(nextIdx);
      setSelectedOptIdx(0);
      soundEffects.playSuccess();
      setTimeout(() => speechService.speak(nextTurn.npc, 0.85), 350);
    } else {
      setMessages(updatedMsgs);
      setFinished(true);
      soundEffects.playFanfare();
      launchConfetti({ count: 80, duration: 1900 });
      if (!completedIds.includes(activeScenario.id)) {
        const nextDone = [...completedIds, activeScenario.id];
        setCompletedIds(nextDone);
        try {
          localStorage.setItem(`wise_roleplay_done_${userId || 'guest'}`, JSON.stringify(nextDone));
        } catch {}
      }
      if (onScenarioComplete) onScenarioComplete(activeScenario.id);
    }
  };

  const handleSpeakAnswer = () => {
    setMicError('');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicError('Seu navegador não suporta reconhecimento de voz. Use o botão "Responder clicando" abaixo (ou abra no Chrome/Edge).');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const currentTurn = activeScenario.turns[turnIdx];
    const targetOption = currentTurn.options[selectedOptIdx] || currentTurn.options[0];

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onerror = () => {
      setIsListening(false);
      setMicError('Não consegui captar o microfone. Verifique a permissão ou clique em "Enviar resposta".');
    };
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      const pct = calcSpeechMatch(transcript, targetOption.en);
      advanceTurn(targetOption.en, targetOption.pt, pct, transcript);
    };

    try {
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  // ==================== TELA DE SELEÇÃO DE CENÁRIOS ====================
  if (!activeScenario) {
    const filteredScenarios =
      levelFilter === 'ALL'
        ? ROLEPLAY_SCENARIOS
        : ROLEPLAY_SCENARIOS.filter((s) => {
            if (levelFilter === 'BASIC') return s.level.includes('A1') || s.level.includes('A2');
            if (levelFilter === 'INTER') return s.level.includes('B1') || s.level.includes('B2');
            if (levelFilter === 'ADV') return s.level.includes('C1') || s.level.includes('C2');
            return true;
          });

    return (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
              Roleplay de Conversação Real ({ROLEPLAY_SCENARIOS.length} cenários • Voz + Áudio)
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Pratique diálogos reais do A1 ao C2 ouvindo um falante em inglês e respondendo no microfone ou por clique.
            </Typography>
          </Box>
          <Chip
            icon={<RecordVoiceOverRoundedIcon sx={{ fontSize: 16 }} />}
            label={`${completedIds.length}/${ROLEPLAY_SCENARIOS.length} concluídos`}
            sx={{
              fontWeight: 700,
              bgcolor: 'rgba(79, 70, 229, 0.12)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
            }}
          />
        </Box>

        {/* Filtro rápido por nível */}
        <Box sx={{ display: 'flex', gap: 0.85, flexWrap: 'wrap', mb: 2.5 }}>
          {[
            { key: 'ALL', label: `Todos (${ROLEPLAY_SCENARIOS.length})` },
            { key: 'BASIC', label: 'A1–A2 • Básico' },
            { key: 'INTER', label: 'B1–B2 • Intermediário' },
            { key: 'ADV', label: 'C1–C2 • Avançado' },
          ].map((f) => (
            <Chip
              key={f.key}
              label={f.label}
              clickable
              onClick={() => setLevelFilter(f.key)}
              sx={{
                fontWeight: 700,
                bgcolor: levelFilter === f.key ? '#4f46e5' : 'background.paper',
                color: levelFilter === f.key ? '#ffffff' : 'text.secondary',
                border: '1px solid',
                borderColor: levelFilter === f.key ? 'transparent' : 'divider',
              }}
            />
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {filteredScenarios.map((sc) => {
            const done = completedIds.includes(sc.id);
            return (
              <Card
                key={sc.id}
                onClick={() => startScenario(sc)}
                sx={{
                  p: 2.25,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderTop: `4px solid ${sc.accent}`,
                  transition: 'transform 0.18s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: isDark ? '0 12px 28px rgba(0,0,0,0.4)' : '0 12px 26px rgba(15,23,42,0.09)',
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                    <Typography sx={{ fontSize: '1.85rem', lineHeight: 1 }}>{sc.emoji}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Chip
                        size="small"
                        label={sc.level}
                        sx={{ height: 22, fontSize: '0.68rem', fontWeight: 800, bgcolor: `${sc.accent}1c`, color: sc.accent }}
                      />
                      {done && <CheckCircleRoundedIcon sx={{ fontSize: 19, color: '#10b981' }} />}
                    </Box>
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>
                    {sc.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5 }}>
                    {sc.desc}
                  </Typography>
                </Box>

                <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {sc.turns.length} falas • {sc.partnerName}
                  </Typography>
                  <Button
                    size="small"
                    variant="contained"
                    sx={{ bgcolor: sc.accent, color: '#ffffff', fontWeight: 700, '&:hover': { bgcolor: sc.accent, filter: 'brightness(0.92)' } }}
                  >
                    {done ? 'Praticar de novo' : 'Iniciar'}
                  </Button>
                </Box>
              </Card>
            );
          })}
        </Box>
      </Box>
    );
  }

  // ==================== TELA DO DIÁLOGO INTERATIVO ====================
  const currentTurn = activeScenario.turns[turnIdx];
  const targetOption = currentTurn?.options?.[selectedOptIdx] || currentTurn?.options?.[0];
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 100;
  const progressPct = finished ? 100 : Math.round((turnIdx / activeScenario.turns.length) * 100);

  return (
    <Box sx={{ maxWidth: 760, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => setActiveScenario(null)} sx={{ color: 'text.secondary' }}>
          Voltar aos cenários
        </Button>
        <Button
          size="small"
          variant="outlined"
          startIcon={<TranslateRoundedIcon />}
          onClick={() => setShowTranslations((v) => !v)}
          sx={{ borderRadius: 99 }}
        >
          {showTranslations ? 'Ocultar tradução PT' : 'Mostrar tradução PT'}
        </Button>
      </Box>

      <Card sx={{ p: { xs: 2, sm: 3 }, borderTop: `4px solid ${activeScenario.accent}` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Typography sx={{ fontSize: '1.6rem' }}>{activeScenario.emoji}</Typography>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                {activeScenario.title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Conversando com {activeScenario.partnerName} ({activeScenario.partnerRole})
              </Typography>
            </Box>
          </Box>
          <Chip size="small" label={activeScenario.level} sx={{ fontWeight: 800, bgcolor: `${activeScenario.accent}1c`, color: activeScenario.accent }} />
        </Box>

        <LinearProgress
          variant="determinate"
          value={progressPct}
          sx={{
            height: 6,
            borderRadius: 99,
            mb: 2.5,
            bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
            '& .MuiLinearProgress-bar': { bgcolor: activeScenario.accent, borderRadius: 99 },
          }}
        />

        {/* Histórico de mensagens estilo chat */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 2.5, maxHeight: 360, overflowY: 'auto', pr: 0.5 }}>
          {messages.map((m, i) => {
            const isNpc = m.sender === 'npc';
            return (
              <Box
                key={i}
                sx={{
                  display: 'flex',
                  justifyContent: isNpc ? 'flex-start' : 'flex-end',
                }}
              >
                <Box
                  sx={{
                    maxWidth: '85%',
                    p: 1.6,
                    borderRadius: isNpc ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
                    bgcolor: isNpc
                      ? isDark
                        ? 'rgba(255,255,255,0.06)'
                        : '#f1f5f9'
                      : isDark
                      ? 'rgba(79, 70, 229, 0.28)'
                      : 'rgba(79, 70, 229, 0.1)',
                    border: '1px solid',
                    borderColor: isNpc ? 'divider' : 'rgba(79, 70, 229, 0.3)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.35 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: isNpc ? activeScenario.accent : '#4f46e5' }}>
                      {isNpc ? activeScenario.partnerName : 'Você'}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                      {!isNpc && typeof m.score === 'number' && (
                        <Chip
                          size="small"
                          label={`${m.score}%`}
                          sx={{
                            height: 18,
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            bgcolor: m.score >= 70 ? 'rgba(16,185,129,0.18)' : 'rgba(245,158,11,0.2)',
                            color: m.score >= 70 ? '#059669' : '#b45309',
                          }}
                        />
                      )}
                      <Tooltip title="Ouvir normal">
                        <IconButton size="small" onClick={() => speechService.speak(m.text, 0.85)} sx={{ p: 0.35 }}>
                          <VolumeUpRoundedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                      {isNpc && (
                        <Tooltip title="Ouvir lento">
                          <IconButton size="small" onClick={() => speechService.speak(m.text, 0.6)} sx={{ p: 0.35, fontSize: '0.75rem' }}>
                            🐢
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.5 }}>
                    {m.text}
                  </Typography>
                  {showTranslations && m.pt && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.4, fontStyle: 'italic' }}>
                      🇧🇷 {m.pt}
                    </Typography>
                  )}
                </Box>
              </Box>
            );
          })}
        </Box>

        {finished ? (
          <Box sx={{ textAlign: 'center', p: 2.5, borderRadius: 3, bgcolor: isDark ? 'rgba(16,185,129,0.12)' : '#ecfdf5', border: '1px solid rgba(16,185,129,0.3)' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#059669' }}>
              🎉 Diálogo concluído com sucesso!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
              Fluência média nesta conversa: <strong>{avgScore}%</strong>
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.25, flexWrap: 'wrap' }}>
              <Button variant="outlined" startIcon={<ReplayRoundedIcon />} onClick={() => startScenario(activeScenario)}>
                Repetir diálogo
              </Button>
              <Button variant="contained" onClick={() => setActiveScenario(null)} sx={{ bgcolor: '#4f46e5', color: '#fff' }}>
                Escolher outro cenário
              </Button>
            </Box>
          </Box>
        ) : (
          <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', mb: 1 }}>
              Escolha sua resposta e fale no microfone (ou clique para enviar):
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
              {currentTurn.options.map((opt, idx) => {
                const selected = idx === selectedOptIdx;
                return (
                  <Box
                    key={idx}
                    onClick={() => setSelectedOptIdx(idx)}
                    sx={{
                      p: 1.5,
                      borderRadius: 2.5,
                      cursor: 'pointer',
                      border: `1.5px solid ${selected ? activeScenario.accent : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
                      bgcolor: selected ? `${activeScenario.accent}14` : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        “{opt.en}”
                      </Typography>
                      {showTranslations && (
                        <Typography variant="caption" color="text.secondary">
                          🇧🇷 {opt.pt}
                        </Typography>
                      )}
                    </Box>
                    <Tooltip title="Ouvir pronúncia antes de falar">
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          speechService.speak(opt.en, 0.8);
                        }}
                      >
                        <VolumeUpRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                );
              })}
            </Box>

            {micError && (
              <Alert severity="warning" sx={{ mb: 1.5, borderRadius: 2 }}>
                {micError}
              </Alert>
            )}

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              <Button
                variant="contained"
                startIcon={isListening ? <StopRoundedIcon /> : <MicRoundedIcon />}
                onClick={handleSpeakAnswer}
                sx={{
                  flex: 1,
                  minWidth: 200,
                  py: 1.15,
                  fontWeight: 800,
                  bgcolor: isListening ? '#ef4444' : activeScenario.accent,
                  color: '#ffffff',
                  '&:hover': { bgcolor: isListening ? '#dc2626' : activeScenario.accent, filter: 'brightness(0.95)' },
                }}
              >
                {isListening ? 'Ouvindo... (clique para parar)' : 'Falar no Microfone'}
              </Button>
              <Button
                variant="outlined"
                onClick={() => advanceTurn(targetOption.en, targetOption.pt, 100)}
                sx={{ py: 1.15, px: 2.25, fontWeight: 700 }}
              >
                Enviar clicando
              </Button>
            </Box>
          </Box>
        )}
      </Card>
    </Box>
  );
}
