/* Local UI translation. Catalog sources and MIT notices are in the installer.
 * No network translation, message rewriting, CSS or model instructions. */
(() => {
  'use strict';
  const VERSION = 'nativo-18';
  if (globalThis.__AGNativePTBR?.version === VERSION) return;
  globalThis.__AGNativePTBR?.destroy();
  const dictionary = globalThis.__AGNativePTBRCatalog;
  delete globalThis.__AGNativePTBRCatalog;
  if (!dictionary) return;
  document.documentElement.lang = 'pt-BR';
  const excluded = 'script,style,pre,code,svg,textarea,input,[contenteditable],.markdown,.markdown-body,.prose,.monaco-editor,.xterm,[data-quotable],[data-message-content],[data-testid=agent-response],[data-testid=user-message-content],[data-testid=user-message-bubble],[data-testid=planner-response-text],[data-testid=user-input-step],[data-testid=conversation-row-sidebar],[data-testid=project-selector-item],[data-testid=project-header]';
  const attributes = ['title','aria-label','placeholder','data-placeholder','data-tooltip-content','data-tooltip','data-title','aria-description'];
  let timer, alive = true, translated = 0, errors = 0, lastError = null;
  const pending = new Set();
  const protectedNode = node => {
    const el = node?.nodeType === 1 ? node : node?.parentElement;
    if (!el) return true;
    // Marketplace descriptions are rendered as code, but are UI, not source code.
    const uiDescription = el.closest('code.whitespace-pre-wrap,[data-testid*=plugin],[data-testid*=customization]');
    if (uiDescription && !el.closest('pre,script,style,textarea,input,[contenteditable],.monaco-editor,.xterm,[data-quotable],[data-message-content],[data-testid=user-input-step],[data-testid=planner-response-text]')) return false;
    return !!el.closest(excluded);
  };
  // Cambrith MIT: complete exact catalog and pure dynamic UI translation rules.
  // Null-prototype map: UI text such as "toString" or "constructor" must not hit Object.prototype.
  const EXACT_MAP = Object.assign(Object.create(null), {
    // Strings of native 2.37.0 that the shared catalog does not cover yet.
    'Higher limits on AI Ultra': 'Limites maiores no AI Ultra',
    'Upgrade to AI Ultra': 'Fazer upgrade para o AI Ultra',
    'Upgrade for access': 'Faça upgrade para acessar',
    'Start paid Pro for Argon & Neon': 'Assine o Pro para usar Argon e Neon',
  }, dictionary);
const SHORT_MONTHS_MAP = {
    jan: 'jan.', feb: 'fev.', mar: 'mar.', apr: 'abr.', may: 'mai.', jun: 'jun.',
    jul: 'jul.', aug: 'ago.', sep: 'set.', sept: 'set.', oct: 'out.', nov: 'nov.', dec: 'dez.'
  };
function formatDateTimePtBr(str) {
    if (!str || typeof str !== 'string') return str;
    let res = str;

    // Convert 12h AM/PM to 24h
    res = res.replace(/\b(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)\b/gi, (match, hStr, mStr, sStr, meridiem) => {
      let h = parseInt(hStr, 10);
      const m = mStr;
      const isPM = meridiem.toUpperCase() === 'PM';
      const isAM = meridiem.toUpperCase() === 'AM';
      if (isPM && h < 12) h += 12;
      if (isAM && h === 12) h = 0;
      const h24 = String(h).padStart(2, '0');
      return sStr ? `${h24}:${m}:${sStr}` : `${h24}:${m}`;
    });

    // Invert month + day in English: "Oct 18" -> "18 de out."
    res = res.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep(?:t)?|Oct|Nov|Dec)\s+(\d{1,2})\b/gi, (match, m, d) => {
      const ptM = SHORT_MONTHS_MAP[m.toLowerCase()] || m;
      return `${d} de ${ptM}`;
    });

    // Relative dates
    res = res
      .replace(/\bToday\b/gi, 'Hoje')
      .replace(/\bYesterday\b/gi, 'Ontem')
      .replace(/\bTomorrow\b/gi, 'Amanhã');

    // Days of the week (full)
    res = res
      .replace(/\bMonday\b/gi, 'Segunda-feira')
      .replace(/\bTuesday\b/gi, 'Terça-feira')
      .replace(/\bWednesday\b/gi, 'Quarta-feira')
      .replace(/\bThursday\b/gi, 'Quinta-feira')
      .replace(/\bFriday\b/gi, 'Sexta-feira')
      .replace(/\bSaturday\b/gi, 'Sábado')
      .replace(/\bSunday\b/gi, 'Domingo');

    // Days of the week (short)
    res = res
      .replace(/\bMon\b/gi, 'Seg')
      .replace(/\bTue\b/gi, 'Ter')
      .replace(/\bWed\b/gi, 'Qua')
      .replace(/\bThu\b/gi, 'Qui')
      .replace(/\bFri\b/gi, 'Sex')
      .replace(/\bSat\b/gi, 'Sáb')
      .replace(/\bSun\b/gi, 'Dom');

    // Months (full)
    res = res
      .replace(/\bJanuary\b/gi, 'Janeiro')
      .replace(/\bFebruary\b/gi, 'Fevereiro')
      .replace(/\bMarch\b/gi, 'Março')
      .replace(/\bApril\b/gi, 'Abril')
      .replace(/\bMay\b/gi, 'Maio')
      .replace(/\bJune\b/gi, 'Junho')
      .replace(/\bJuly\b/gi, 'Julho')
      .replace(/\bAugust\b/gi, 'Agosto')
      .replace(/\bSeptember\b/gi, 'Setembro')
      .replace(/\bOctober\b/gi, 'Outubro')
      .replace(/\bNovember\b/gi, 'Novembro')
      .replace(/\bDecember\b/gi, 'Dezembro');

    // Months (short)
    res = res
      .replace(/\bJan\b/gi, 'jan.')
      .replace(/\bFeb\b/gi, 'fev.')
      .replace(/\bMar\b/gi, 'mar.')
      .replace(/\bApr\b/gi, 'abr.')
      .replace(/\bMay\b/gi, 'mai.')
      .replace(/\bJun\b/gi, 'jun.')
      .replace(/\bJul\b/gi, 'jul.')
      .replace(/\bAug\b/gi, 'ago.')
      .replace(/\bSep(?:t)?\b/gi, 'set.')
      .replace(/\bOct\b/gi, 'out.')
      .replace(/\bNov\b/gi, 'nov.')
      .replace(/\bDec\b/gi, 'dez.');

    return res;
  }
function translateDuration(str) {
    if (!str) return str;
    return str
      .replace(/\b(\d+)\s*days?\b/gi, (match, n) => n === '1' ? '1 dia' : `${n} dias`)
      .replace(/\b(\d+)\s*hours?\b/gi, (match, n) => n === '1' ? '1 hora' : `${n} horas`)
      .replace(/\b(\d+)\s*minutes?\b/gi, (match, n) => n === '1' ? '1 minuto' : `${n} minutos`)
      .replace(/\b(\d+)\s*seconds?\b/gi, (match, n) => n === '1' ? '1 segundo' : `${n} segundos`);
  }

function translateDynamic(s) {
    let m;
    // Settings > Environment (2.39): surface label is "remote" or a custom name.
    if ((m = /^Configure global network secrets and environment variables for your (.+) environments\.$/.exec(s))) return `Configure segredos de rede e variáveis de ambiente globais para seus ambientes ${m[1] === 'remote' ? 'remotos' : m[1]}.`;
    if ((m = /^Configure global network secrets for your (.+) environments\.$/.exec(s))) return `Configure segredos de rede globais para seus ambientes ${m[1] === 'remote' ? 'remotos' : m[1]}.`;
    // Context window and quota popovers (2.38+).
    if ((m = /^(\d+(?:[.,]\d+)?)% used$/.exec(s))) return `${m[1]}% usado`;
    if ((m = /^Context window (\d+(?:[.,]\d+)?)% full$/.exec(s))) return `Janela de contexto ${m[1]}% cheia`;
    // 2.40 additions with a variable part.
    if ((m = /^Out of quota · resets in (.+)$/.exec(s))) return `Sem cota · redefine em ${m[1]}`;
    if ((m = /^Choose model for (.+)$/.exec(s))) return `Escolher modelo para ${m[1]}`;
    if ((m = /^Thinking effort for (.+)$/.exec(s))) return `Nível de raciocínio para ${m[1]}`;
    if ((m = /^More options for (.+)$/.exec(s))) return `Mais opções para ${m[1]}`;
    if ((m = /^Details for (.+)$/.exec(s))) return `Detalhes de ${m[1]}`;
    if ((m = /^Running for (.+)$/.exec(s))) return `Em execução há ${m[1]}`;
    if ((m = /^Branch, current: (.+)$/.exec(s))) return `Branch, atual: ${m[1]}`;
    if ((m = /^Environment: (.+)$/.exec(s))) return `Ambiente: ${m[1]}`;
    if ((m = /^Go to turn (\d+)$/.exec(s))) return `Ir para o turno ${m[1]}`;
    if ((m = /^Select project, current: (.+)$/.exec(s))) return `Selecionar projeto, atual: ${EXACT_MAP[m[1]] || m[1]}`;
    if ((m = /^Select workspace, current: (.+)$/.exec(s))) return `Selecionar espaço de trabalho, atual: ${EXACT_MAP[m[1]] || m[1]}`;
    // Settings > Shortcuts (aria-labels with key and command name).
    if ((m = /^Shortcut (.+?) for (.+)$/.exec(s))) return `Atalho ${m[1]} para ${EXACT_MAP[m[2]] || m[2]}`;
    if ((m = /^Remove shortcut (.+?) for (.+)$/.exec(s))) return `Remover atalho ${m[1]} de ${EXACT_MAP[m[2]] || m[2]}`;
    if ((m = /^Add shortcut for (.+)$/.exec(s))) return `Adicionar atalho para ${EXACT_MAP[m[1]] || m[1]}`;
    if ((m = /^Recording shortcut for (.+)$/.exec(s))) return `Gravando atalho para ${EXACT_MAP[m[1]] || m[1]}`;
    if ((m = /^(\d+(?:[.,]\d+)?)% of the context window used$/.exec(s))) return `${m[1]}% da janela de contexto usada`;
    if ((m = /^(\d+(?:[.,]\d+)?)% left$/.exec(s))) return `${m[1]}% restante`;
    if ((m = /^(\d+)\s?([smhdw]) limit$/.exec(s))) return `Limite de ${m[1]}${m[2]}`;
    // Composer selectors (aria-label with the current value, 2.39).
    if ((m = /^Where the agent runs, current: (.+)$/.exec(s))) return `Onde o agente executa, atual: ${EXACT_MAP[m[1]] || m[1]}`;
    if ((m = /^Agent permissions preset selector, current: (.+)$/.exec(s))) return `Seletor de permissões do agente, atual: ${EXACT_MAP[m[1]] || m[1]}`;
    // Home greetings with the account name (templates in the native bundle).
    if ((m = /^Hey (.+?), what should we build today\?$/.exec(s))) return `Olá, ${m[1]}, o que vamos construir hoje?`;
    if ((m = /^Welcome back, (.+?)\. Where should we pick up\?$/.exec(s))) return `Bem-vindo de volta, ${m[1]}. Onde paramos?`;
    if ((m = /^Good to see you, (.+?)\. What's next\?$/.exec(s))) return `Que bom ver você, ${m[1]}. Qual é o próximo passo?`;
    if ((m = /^Thought for (\d+)h\s*(\d+)m\s*(\d+)s$/i.exec(s))) return `Pensou por ${m[1]}h ${m[2]}m ${m[3]}s`;
    if ((m = /^Thought for (\d+)h\s*(\d+)m$/i.exec(s))) return `Pensou por ${m[1]}h ${m[2]}m`;
    if ((m = /^Thought for (\d+)h$/i.exec(s))) return `Pensou por ${m[1]}h`;
    if ((m = /^Thought for <1s$/i.exec(s))) return "Pensou por <1s";
    if ((m = /^Thought for (\d+)\s+seconds?$/i.exec(s))) return `Pensou por ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}`;
    if ((m = /^Thought for (\d+)s$/.exec(s))) return `Pensou por ${m[1]}s`;
    if ((m = /^Thought for (\d+)m (\d+)s$/.exec(s))) return `Pensou por ${m[1]}m ${m[2]}s`;
    if ((m = /^Thought for (\d+)m$/.exec(s))) return `Pensou por ${m[1]}m`;
    if ((m = /^Worked for (\d+)s$/.exec(s))) return `Trabalhou por ${m[1]}s`;
    if ((m = /^Worked for (\d+)m (\d+)s$/.exec(s))) return `Trabalhou por ${m[1]}m ${m[2]}s`;
    if ((m = /^Worked for (\d+)m$/.exec(s))) return `Trabalhou por ${m[1]}m`;
    if ((m = /^Worked for (\d+)h (\d+)m$/.exec(s))) return `Trabalhou por ${m[1]}h ${m[2]}m`;
    if ((m = /^Worked for (\d+)h$/.exec(s))) return `Trabalhou por ${m[1]}h`;

    // Timestamps relativos avulsos e em mensagens de chat (ex: "1m ago", "2h ago", "1d ago", "30s ago")
    if ((m = /^(\d+)\s*(s|sec|seconds?)\s*ago$/i.exec(s))) {
      return `há ${m[1]}s`;
    }
    if ((m = /^(\d+)\s*(m|min|minutes?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return m[2].toLowerCase().startsWith('minut')
        ? `há ${n} ${n === '1' ? 'minuto' : 'minutos'}`
        : `há ${n} min`;
    }
    if ((m = /^(\d+)\s*(h|hr|hours?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return m[2].toLowerCase().startsWith('hour')
        ? `há ${n} ${n === '1' ? 'hora' : 'horas'}`
        : `há ${n}h`;
    }
    if ((m = /^(\d+)\s*(d|days?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return m[2].toLowerCase().startsWith('day')
        ? `há ${n} ${n === '1' ? 'dia' : 'dias'}`
        : `há ${n}d`;
    }
    if ((m = /^(\d+)\s*(w|weeks?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return m[2].toLowerCase().startsWith('week')
        ? `há ${n} ${n === '1' ? 'semana' : 'semanas'}`
        : `há ${n} sem`;
    }
    if ((m = /^(\d+)\s*(mo|months?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return `há ${n} ${n === '1' ? 'mês' : 'meses'}`;
    }
    if ((m = /^(\d+)\s*(y|years?)\s*ago$/i.exec(s))) {
      const n = m[1];
      return `há ${n} ${n === '1' ? 'ano' : 'anos'}`;
    }

    // Prefixo de status com timestamp relativo (ex: "Sent 1m ago", "Edited 2h ago")
    if ((m = /^(Sent|Edited|Finished|Started)\s+(\d+)\s*(m|min|minutes?)\s*ago$/i.exec(s))) {
      const verbMap = { sent: 'Enviado', edited: 'Editado', finished: 'Concluído', started: 'Iniciado' };
      const verb = verbMap[m[1].toLowerCase()] || m[1];
      const n = m[2];
      return `${verb} há ${n} min`;
    }
    if ((m = /^(Sent|Edited|Finished|Started)\s+(\d+)\s*(h|hr|hours?)\s*ago$/i.exec(s))) {
      const verbMap = { sent: 'Enviado', edited: 'Editado', finished: 'Concluído', started: 'Iniciado' };
      const verb = verbMap[m[1].toLowerCase()] || m[1];
      return `${verb} há ${m[2]}h`;
    }
    if ((m = /^(Sent|Edited|Finished|Started)\s+(\d+)\s*(d|days?)\s*ago$/i.exec(s))) {
      const verbMap = { sent: 'Enviado', edited: 'Editado', finished: 'Concluído', started: 'Iniciado' };
      const verb = verbMap[m[1].toLowerCase()] || m[1];
      return `${verb} há ${m[2]}d`;
    }
    if ((m = /^(Sent|Edited|Finished|Started)\s+(\d+)\s*(s|sec|seconds?)\s*ago$/i.exec(s))) {
      const verbMap = { sent: 'Enviado', edited: 'Editado', finished: 'Concluído', started: 'Iniciado' };
      const verb = verbMap[m[1].toLowerCase()] || m[1];
      return `${verb} há ${m[2]}s`;
    }

    // Atualização de horário e timestamps de conversas, arquivos e tarefas (Updated / Created / Last updated)
    if ((m = /^Updated\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Atualizado às ${formatDateTimePtBr(m[1])}`;
    }
    if ((m = /^Updated\s+([A-Za-zçãéíóú\d\s.,/-]+?),\s*(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Atualizado em ${formatDateTimePtBr(m[1].trim())}, às ${formatDateTimePtBr(m[2])}`;
    }
    if ((m = /^Updated\s+([A-Za-zçãéíóú\d\s.,/-]+)$/i.exec(s))) {
      const raw = m[1].trim();
      if (/^(?:just now|agora mesmo)$/i.test(raw)) return "Atualizado agora mesmo";
      if (/^(?:yesterday|ontem)$/i.test(raw)) return "Atualizado ontem";
      if (/^(?:today|hoje)$/i.test(raw)) return "Atualizado hoje";
      let relM;
      if ((relM = /^(\d+)\s*(?:s|sec|seconds?)\s*ago$/i.exec(raw))) return `Atualizado há ${relM[1]} ${relM[1] === '1' ? 'segundo' : 'segundos'}`;
      if ((relM = /^(\d+)\s*(?:m|min|minutes?)\s*ago$/i.exec(raw))) return `Atualizado há ${relM[1]} ${relM[1] === '1' ? 'minuto' : 'minutos'}`;
      if ((relM = /^(\d+)\s*(?:h|hr|hours?)\s*ago$/i.exec(raw))) return `Atualizado há ${relM[1]} ${relM[1] === '1' ? 'hora' : 'horas'}`;
      if ((relM = /^(\d+)\s*(?:d|days?)\s*ago$/i.exec(raw))) return `Atualizado há ${relM[1]} ${relM[1] === '1' ? 'dia' : 'dias'}`;
      return `Atualizado em ${formatDateTimePtBr(raw)}`;
    }
    if ((m = /^Created\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Criado às ${formatDateTimePtBr(m[1])}`;
    }
    if ((m = /^Created\s+([A-Za-zçãéíóú\d\s.,/-]+?),\s*(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Criado em ${formatDateTimePtBr(m[1].trim())}, às ${formatDateTimePtBr(m[2])}`;
    }
    if ((m = /^Created\s+([A-Za-zçãéíóú\d\s.,/-]+)$/i.exec(s))) {
      const raw = m[1].trim();
      if (/^(?:just now|agora mesmo)$/i.test(raw)) return "Criado agora mesmo";
      if (/^(?:yesterday|ontem)$/i.test(raw)) return "Criado ontem";
      if (/^(?:today|hoje)$/i.test(raw)) return "Criado hoje";
      let relM;
      if ((relM = /^(\d+)\s*(?:s|sec|seconds?)\s*ago$/i.exec(raw))) return `Criado há ${relM[1]} ${relM[1] === '1' ? 'segundo' : 'segundos'}`;
      if ((relM = /^(\d+)\s*(?:m|min|minutes?)\s*ago$/i.exec(raw))) return `Criado há ${relM[1]} ${relM[1] === '1' ? 'minuto' : 'minutos'}`;
      if ((relM = /^(\d+)\s*(?:h|hr|hours?)\s*ago$/i.exec(raw))) return `Criado há ${relM[1]} ${relM[1] === '1' ? 'hora' : 'horas'}`;
      if ((relM = /^(\d+)\s*(?:d|days?)\s*ago$/i.exec(raw))) return `Criado há ${relM[1]} ${relM[1] === '1' ? 'dia' : 'dias'}`;
      // Ação de arquivo: Created index.js
      if (/^[A-Za-z0-9_.\-\/\\]+\.[a-zA-Z0-9_-]+$/.test(raw)) return `Criou ${raw}`;
      return `Criado em ${formatDateTimePtBr(raw)}`;
    }
    if ((m = /^Last updated\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Última atualização às ${formatDateTimePtBr(m[1])}`;
    }
    if ((m = /^Last updated:\s*(.+)$/i.exec(s))) {
      return `Última atualização: ${formatDateTimePtBr(m[1])}`;
    }
    if ((m = /^Edited\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?)$/i.exec(s))) {
      return `Editado às ${formatDateTimePtBr(m[1])}`;
    }
    if ((m = /^Edited\s+([A-Za-z0-9_.\-\/\\]+\.[a-zA-Z0-9_-]+)$/.exec(s))) {
      return `Editou ${m[1]}`;
    }
    if ((m = /^Deleted\s+([A-Za-z0-9_.\-\/\\]+\.[a-zA-Z0-9_-]+)$/.exec(s))) {
      return `Excluiu ${m[1]}`;
    }

    // Ações de menus de contexto e submenus
    if (/^Copy\s*([>›\u203a\u2192])$/i.test(s)) return `Copiar ${s.slice(-1)}`;
    if (/^Split\s*([>›\u203a\u2192])$/i.test(s)) return `Dividir ${s.slice(-1)}`;
    if ((m = /^Copy\s+(.+)$/i.exec(s))) {
      const target = m[1].trim();
      if (/^Conversation ID$/i.test(target)) return "Copiar ID da conversa";
      if (/^Project Name$/i.test(target)) return "Copiar nome do projeto";
      if (/^Conversation Name$/i.test(target)) return "Copiar nome da conversa";
    }

    // Ações de execução de comandos e ferramentas em tempo real (Tool Group Collapsible)
    function resolveEntityCounts(str) {
      if (!str) return str;
      return str
        .replace(/(\d+)\s+web\s+searches\b/gi, (_, num) => `${num} ${num === '1' ? 'pesquisa na web' : 'pesquisas na web'}`)
        .replace(/(\d+)\s+web\s+search\b/gi, (_, num) => `${num} pesquisa na web`)
        .replace(/\bweb\s+searches\b/gi, 'pesquisas na web')
        .replace(/\bweb\s+search\b/gi, 'pesquisa na web')
        .replace(/(\d+)\s+code\s+searches\b/gi, (_, num) => `${num} ${num === '1' ? 'pesquisa de código' : 'pesquisas de código'}`)
        .replace(/(\d+)\s+code\s+search\b/gi, (_, num) => `${num} pesquisa de código`)
        .replace(/\bcode\s+searches\b/gi, 'pesquisas de código')
        .replace(/\bcode\s+search\b/gi, 'pesquisa de código')
        .replace(/(\d+)\s+searches\b/gi, (_, num) => `${num} ${num === '1' ? 'pesquisa' : 'pesquisas'}`)
        .replace(/(\d+)\s+search\b/gi, (_, num) => `${num} pesquisa`)
        .replace(/\bsearches\b/gi, 'pesquisas')
        .replace(/(\d+)\s+files?/gi, (_, num) => `${num} ${num === '1' ? 'arquivo' : 'arquivos'}`)
        .replace(/\bfiles\b/gi, 'arquivos')
        .replace(/\bfile\b/gi, 'arquivo')
        .replace(/(\d+)\s+folders?/gi, (_, num) => `${num} ${num === '1' ? 'pasta' : 'pastas'}`)
        .replace(/\bfolders\b/gi, 'pastas')
        .replace(/\bfolder\b/gi, 'pasta')
        .replace(/(\d+)\s+actions?/gi, (_, num) => `${num} ${num === '1' ? 'ação' : 'ações'}`)
        .replace(/\bactions\b/gi, 'ações')
        .replace(/\baction\b/gi, 'ação')
        .replace(/(\d+)\s+tools?/gi, (_, num) => `${num} ${num === '1' ? 'ferramenta' : 'ferramentas'}`)
        .replace(/\btools\b/gi, 'ferramentas')
        .replace(/\btool\b/gi, 'ferramenta')
        .replace(/(\d+)\s+commands?/gi, (_, num) => `${num} ${num === '1' ? 'comando' : 'comandos'}`)
        .replace(/\bcommands\b/gi, 'comandos')
        .replace(/\bcommand\b/gi, 'comando')
        .replace(/(\d+)\s+tasks?/gi, (_, num) => `${num} ${num === '1' ? 'tarefa' : 'tarefas'}`)
        .replace(/\btasks\b/gi, 'tarefas')
        .replace(/\btask\b/gi, 'tarefa')
        .replace(/(\d+)\s+pages?/gi, (_, num) => `${num} ${num === '1' ? 'página' : 'páginas'}`)
        .replace(/\bpages\b/gi, 'páginas')
        .replace(/\bpage\b/gi, 'página')
        .replace(/(\d+)\s+browsers?/gi, (_, num) => `${num} ${num === '1' ? 'navegador' : 'navegadores'}`)
        .replace(/\bbrowsers\b/gi, 'navegadores')
        .replace(/\bbrowser\b/gi, 'navegador')
        .replace(/(\d+)\s+images?/gi, (_, num) => `${num} ${num === '1' ? 'imagem' : 'imagens'}`)
        .replace(/\bimages\b/gi, 'imagens')
        .replace(/\bimage\b/gi, 'imagem')
        .replace(/(\d+)\s+artifacts?/gi, (_, num) => `${num} ${num === '1' ? 'artefato' : 'artefatos'}`)
        .replace(/\bartifacts\b/gi, 'artefatos')
        .replace(/\bartifact\b/gi, 'artefato')
        .replace(/(\d+)\s+subagents?/gi, (_, num) => `${num} ${num === '1' ? 'subagente' : 'subagentes'}`)
        .replace(/\bsubagents\b/gi, 'subagentes')
        .replace(/\bsubagent\b/gi, 'subagente')
        .replace(/(\d+)\s+agents?/gi, (_, num) => `${num} ${num === '1' ? 'agente' : 'agentes'}`)
        .replace(/\bagents\b/gi, 'agentes')
        .replace(/\bagent\b/gi, 'agente')
        .replace(/(\d+)\s+steps?/gi, (_, num) => `${num} ${num === '1' ? 'etapa' : 'etapas'}`)
        .replace(/\bsteps\b/gi, 'etapas')
        .replace(/\bstep\b/gi, 'etapa')
        .replace(/(\d+)\s+tests?/gi, (_, num) => `${num} ${num === '1' ? 'teste' : 'testes'}`)
        .replace(/\btests\b/gi, 'testes')
        .replace(/\btest\b/gi, 'teste')
        .replace(/(\d+)\s+edits?/gi, (_, num) => `${num} ${num === '1' ? 'edição' : 'edições'}`)
        .replace(/\bedits\b/gi, 'edições')
        .replace(/\bedit\b/gi, 'edição')
        .replace(/(\d+)\s+directories\b/gi, (_, num) => `${num} diretórios`)
        .replace(/(\d+)\s+directory\b/gi, (_, num) => `${num} diretório`)
        .replace(/\b1\s+comandos\b/gi, '1 comando')
        .replace(/\b1\s+ações\b/gi, '1 ação')
        .replace(/\b1\s+arquivos\b/gi, '1 arquivo')
        .replace(/\b1\s+pastas\b/gi, '1 pasta')
        .replace(/\b1\s+ferramentas\b/gi, '1 ferramenta')
        .replace(/\b1\s+pesquisas\b/gi, '1 pesquisa')
        .replace(/\b1\s+tarefas\b/gi, '1 tarefa')
        .replace(/\b1\s+páginas\b/gi, '1 página')
        .replace(/\b1\s+navegadores\b/gi, '1 navegador')
        .replace(/\b1\s+imagens\b/gi, '1 imagem')
        .replace(/\b1\s+artefatos\b/gi, '1 artefato')
        .replace(/\b1\s+subagentes\b/gi, '1 subagente')
        .replace(/\b1\s+agentes\b/gi, '1 agente')
        .replace(/\b1\s+etapas\b/gi, '1 etapa')
        .replace(/\b1\s+testes\b/gi, '1 teste')
        .replace(/\b1\s+edições\b/gi, '1 edição');
    }

    function resolveCommandCount(cmdStr) {
      if (!cmdStr) return cmdStr;
      return resolveEntityCounts(cmdStr)
        .replace(/(\d+)\s+commands?/gi, (_, num) => `${num} ${num === '1' ? 'comando' : 'comandos'}`)
        .replace(/\b1\s+comandos\b/gi, '1 comando');
    }
    function resolveFileCount(fileStr) {
      return resolveEntityCounts(fileStr);
    }

    // Regras de Timed / Timing / Schedule / Timer
    if ((m = /^Timed\s+(\d+)\s*seconds?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}${chev}`;
    }
    if ((m = /^Timed\s+(\d+)\s*minutes?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]} ${m[1] === '1' ? 'minuto' : 'minutos'}${chev}`;
    }
    if ((m = /^Timed\s+(\d+)\s*hours?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]} ${m[1] === '1' ? 'hora' : 'horas'}${chev}`;
    }
    if ((m = /^Timed\s+(\d+)\s*(?:milliseconds?|ms)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]} ms${chev}`;
    }
    if ((m = /^Timed\s+(\d+)s(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]}s${chev}`;
    }
    if ((m = /^Timed\s+(\d+)m(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]}m${chev}`;
    }
    if ((m = /^Timed\s+(\d+)h(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizou ${m[1]}h${chev}`;
    }
    if ((m = /^Timing\s+(\d+)\s*seconds?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}${chev}`;
    }
    if ((m = /^Timing\s+(\d+)\s*minutes?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]} ${m[1] === '1' ? 'minuto' : 'minutos'}${chev}`;
    }
    if ((m = /^Timing\s+(\d+)\s*hours?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]} ${m[1] === '1' ? 'hora' : 'horas'}${chev}`;
    }
    if ((m = /^Timing\s+(\d+)s(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]}s${chev}`;
    }
    if ((m = /^Timing\s+(\d+)m(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]}m${chev}`;
    }
    if ((m = /^Timing\s+(\d+)h(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Temporizando ${m[1]}h${chev}`;
    }
    if ((m = /^Finished waiting\s+(\d+)\s*seconds?\.?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Concluiu espera de ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}.${chev}`;
    }
    if ((m = /^Finished waiting\s+(\d+)\s*minutes?\.?(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Concluiu espera de ${m[1]} ${m[1] === '1' ? 'minuto' : 'minutos'}.${chev}`;
    }
    if ((m = /^Waiting for command completion \(up to (\d+)\s*seconds?\)$/i.exec(s))) {
      return `Aguardando conclusão do comando (até ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'})`;
    }
    if ((m = /^Waiting for (\d+)\s*seconds?$/i.exec(s))) {
      return `Aguardando ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}`;
    }
    if ((m = /^Waited for (\d+)\s*seconds?$/i.exec(s))) {
      return `Aguardou ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}`;
    }
    if ((m = /^Waited (\d+)\s*seconds?$/i.exec(s))) {
      return `Aguardou ${m[1]} ${m[1] === '1' ? 'segundo' : 'segundos'}`;
    }
    if ((m = /^Timer:\s*(\d+)s(?:,\s*Prompt:\s*(.*))?$/i.exec(s))) {
      return `Temporizador: ${m[1]}s${m[2] ? `, Instrução: ${m[2]}` : ''}`;
    }
    if (/^Timer has expired$/i.test(s)) {
      return "O temporizador expirou";
    }
    if (/^Checking command status$/i.test(s)) {
      return "Verificando status do comando";
    }
    if (/^Checked command status$/i.test(s)) {
      return "Verificou status do comando";
    }
    if ((m = /^Executing task:\s*(.+)$/i.exec(s))) {
      return `Executando tarefa: ${m[1]}`;
    }
    if ((m = /^task cancelled \(reason:\s*(.+)\)$/i.exec(s))) {
      return `tarefa cancelada (motivo: ${m[1]})`;
    }
    if ((m = /^Rejected sending (termination request|input) to command$/i.exec(s))) {
      return `Rejeitou o envio de ${m[1] === 'input' ? 'entrada' : 'solicitação de encerramento'} para o comando`;
    }
    if ((m = /^Sent (termination request|input) to command$/i.exec(s))) {
      return `Enviou ${m[1] === 'input' ? 'entrada' : 'solicitação de encerramento'} para o comando`;
    }
    if ((m = /^Suggested sending (termination request|input) to command$/i.exec(s))) {
      return `Sugeriu envio de ${m[1] === 'input' ? 'entrada' : 'solicitação de encerramento'} para o comando`;
    }
    if ((m = /^Error sending (termination request|input) to command$/i.exec(s))) {
      return `Erro ao enviar ${m[1] === 'input' ? 'entrada' : 'solicitação de encerramento'} para o comando`;
    }
    if ((m = /^Sending (termination request|input) to command$/i.exec(s))) {
      return `Enviando ${m[1] === 'input' ? 'entrada' : 'solicitação de encerramento'} para o comando`;
    }

    // Regras de agrupamento com suporte tanto a inglês quanto a português prévio e chevrons
    if ((m = /^Explor(?:ou|ed)\s+(.+?),\s*(?:executou|ran)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Explorou ${resolveEntityCounts(m[1])}, executou ${resolveCommandCount(m[2])}${chev}`;
    }
    if ((m = /^Explor(?:ando|ing)\s+(.+?),\s*(?:executando|running)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Explorando ${resolveEntityCounts(m[1])}, executando ${resolveCommandCount(m[2])}${chev}`;
    }
    if ((m = /^Explor(?:ou|ed)\s+(.+?),\s*(?:pesquisou|searched)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Explorou ${resolveEntityCounts(m[1])}, pesquisou ${resolveEntityCounts(m[2])}${chev}`;
    }
    if ((m = /^Explor(?:ando|ing)\s+(.+?),\s*(?:pesquisando|searching)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Explorando ${resolveEntityCounts(m[1])}, pesquisando ${resolveEntityCounts(m[2])}${chev}`;
    }
    if ((m = /^(?:Searching|Pesquisando)\s+(.+?),\s*(?:running|executando)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Pesquisando ${resolveEntityCounts(m[1])}, executando ${resolveCommandCount(m[2])}${chev}`;
    }
    if ((m = /^(?:Searched|Pesquisou)\s+(.+?),\s*(?:ran|executou)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[3] ? ` ${m[3]}` : '';
      return `Pesquisou ${resolveEntityCounts(m[1])}, executou ${resolveCommandCount(m[2])}${chev}`;
    }
    if ((m = /^Explor(?:ou|ed)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Explorou ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^Explor(?:ando|ing)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Explorando ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Searching|Pesquisando)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Pesquisando ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Searched|Pesquisou)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Pesquisou ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Editing|Editando)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Editando ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Edited|Editou)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Editou ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Running|Executando)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Executando ${resolveCommandCount(m[1])}${chev}`;
    }
    if ((m = /^(?:Ran|Executou)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Executou ${resolveCommandCount(m[1])}${chev}`;
    }
    if ((m = /^(?:Reading|Lendo)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Lendo ${resolveEntityCounts(m[1])}${chev}`;
    }
    if ((m = /^(?:Read|Leu)\s+(.+?)(?:\s*([>v›▼▶]))?$/i.exec(s))) {
      const chev = m[2] ? ` ${m[2]}` : '';
      return `Leu ${resolveEntityCounts(m[1])}${chev}`;
    }

    // Ações de gerenciamento de tarefas (Checked task, Killed task, etc.)
    if ((m = /^Checked task\s+(.+)$/i.exec(s))) {
      return `Verificou tarefa ${m[1]}`;
    }
    if ((m = /^Checking task\s+(.+)$/i.exec(s))) {
      return `Verificando tarefa ${m[1]}`;
    }
    if ((m = /^Killed task\s+(.+)$/i.exec(s))) {
      return `Encerrou tarefa ${m[1]}`;
    }
    if ((m = /^Killing task\s+(.+)$/i.exec(s))) {
      return `Encerrando tarefa ${m[1]}`;
    }
    if ((m = /^(?:Cancelled|Canceled) task\s+(.+)$/i.exec(s))) {
      return `Cancelou tarefa ${m[1]}`;
    }
    if ((m = /^Cancelling task\s+(.+)$/i.exec(s))) {
      return `Cancelando tarefa ${m[1]}`;
    }
    if ((m = /^Started task\s+(.+)$/i.exec(s))) {
      return `Iniciou tarefa ${m[1]}`;
    }
    if ((m = /^Starting task\s+(.+)$/i.exec(s))) {
      return `Iniciando tarefa ${m[1]}`;
    }
    if ((m = /^Managed task\s+(.+)$/i.exec(s))) {
      return `Gerenciou tarefa ${m[1]}`;
    }
    if ((m = /^Managing task\s+(.+)$/i.exec(s))) {
      return `Gerenciando tarefa ${m[1]}`;
    }
    if ((m = /^Sent input to task\s+(.+)$/i.exec(s))) {
      return `Enviou entrada para a tarefa ${m[1]}`;
    }
    if ((m = /^Sending input to task\s+(.+)$/i.exec(s))) {
      return `Enviando entrada para a tarefa ${m[1]}`;
    }
    if (/^Listed tasks$/i.test(s)) {
      return "Listou tarefas";
    }
    if (/^Listing tasks$/i.test(s)) {
      return "Listando tarefas";
    }
    if ((m = /^Ran task\s+(.+)$/i.exec(s))) {
      return `Executou tarefa ${m[1]}`;
    }
    if ((m = /^Running task\s+(.+)$/i.exec(s))) {
      return `Executando tarefa ${m[1]}`;
    }

    // Ações de arquivos e subagentes
    if ((m = /^Viewed file\s+(.+)$/i.exec(s))) {
      return `Visualizou arquivo ${m[1]}`;
    }
    if ((m = /^Viewing file\s+(.+)$/i.exec(s))) {
      return `Visualizando arquivo ${m[1]}`;
    }
    if ((m = /^Created file\s+(.+)$/i.exec(s))) {
      return `Criou arquivo ${m[1]}`;
    }
    if ((m = /^Creating file\s+(.+)$/i.exec(s))) {
      return `Criando arquivo ${m[1]}`;
    }
    if ((m = /^Invoked subagent\s+(.+)$/i.exec(s))) {
      return `Invocou subagente ${m[1]}`;
    }
    if ((m = /^Invoking subagent\s+(.+)$/i.exec(s))) {
      return `Invocando subagente ${m[1]}`;
    }
    if ((m = /^Sent message to\s+(.+)$/i.exec(s))) {
      return `Enviou mensagem para ${m[1]}`;
    }
    if ((m = /^Sending message to\s+(.+)$/i.exec(s))) {
      return `Enviando mensagem para ${m[1]}`;
    }
    if (/^Listed subagents$/i.test(s)) {
      return "Listou subagentes";
    }
    if (/^Listing subagents$/i.test(s)) {
      return "Listando subagentes";
    }

    // Sentenças de raciocínio, análise e fluxo do modelo
    if (/^Analysis (?:centers|focuses) on/i.test(s)) {
      return s
        .replace(/Analysis (?:centers|focuses) on the "(.+?)" section of the (?:documentation|file),? examining localized modules, specifically the interface elements and the MCP server catalog configuration\.?/gi,
          'A análise se concentra na seção "$1" da documentação, examinando os módulos localizados, especificamente os elementos de interface e a configuração do catálogo de servidores MCP.')
        .replace(/Analysis (?:centers|focuses) on the "(.+?)" section of the (.+?) file\.?/gi,
          'A análise se concentra na seção "$1" do arquivo $2.')
        .replace(/The catalog's configuration fields are key, especially considering the (\d+) servers it manages\.?/gi,
          'Os campos de configuração do catálogo são fundamentais, especialmente considerando os $1 servidores que ele gerencia.')
        .replace(/The catalog includes configuration fields for the (\d+) servers\.?/gi,
          'O catálogo inclui campos de configuração para os $1 servidores.')
        .replace(/Also looking at the new features implemented since the last table update, focusing on improvements to environment selection\.?/gi,
          'Também analisando os novos recursos implementados desde a última atualização da tabela, com foco em melhorias na seleção de ambiente.')
        .replace(/Analyzing new features implemented since the last table update\.?/gi,
          'Analisando os novos recursos implementados desde a última atualização da tabela.')
        .replace(/This section details the localized modules, specifically the interface elements and the MCP server catalog\.?/gi,
          'Esta seção detalha os módulos localizados, especificamente os elementos de interface e o catálogo de servidores MCP.')
        .replace(/This section details the (.+?), specifically the (.+?)\.?/gi,
          'Esta seção detalha $1, especificamente $2.')
        .replace(/This section details the (.+?)\.?/gi,
          'Esta seção detalha $1.');
    }

    if ((m = /^Analysis (?:focuses|centers) on (?:the )?["']?(.+?)["']? section of the (.+?) file\.?$/i.exec(s))) {
      return `A análise se concentra na seção "${m[1]}" do arquivo ${m[2]}.`;
    }
    if ((m = /^This section details the (.+?), specifically the (.+?)\.?$/i.exec(s))) {
      return `Esta seção detalha ${m[1]}, especificamente ${m[2]}.`;
    }
    if ((m = /^This section details the (.+?)\.?$/i.exec(s))) {
      return `Esta seção detalha ${m[1]}.`;
    }
    if ((m = /^The catalog includes configuration fields for the (\d+) servers\.?$/i.exec(s))) {
      return `O catálogo inclui campos de configuração para os ${m[1]} servidores.`;
    }
    if ((m = /^Analyzing new features implemented since the last table update\.?$/i.exec(s))) {
      return "Analisando os novos recursos implementados desde a última atualização da tabela.";
    }
    if ((m = /^Focus is on environment selection enhancements, including (.+?) options and associated Git compatibility notices\.?$/i.exec(s))) {
      return `O foco está nas melhorias de seleção de ambiente, incluindo opções de ${m[1]} e avisos de compatibilidade Git associados.`;
    }
    if ((m = /^Executing a Python script that reads a JavaScript file and uses regular expressions\.?$/i.exec(s))) {
      return "Executando um script Python que lê um arquivo JavaScript e usa expressões regulares.";
    }
    if ((m = /^The script likely aims to process or extract information from the JavaScript content\.?$/i.exec(s))) {
      return "O script provavelmente visa processar ou extrair informações do conteúdo JavaScript.";
    }
    if ((m = /^Upon completion, the script's execution status is available for inspection\.?$/i.exec(s))) {
      return "Após a conclusão, o status de execução do script estará disponível para inspeção.";
    }
    if ((m = /^Investigating\s+(.+)$/i.exec(s))) {
      return `Investigando ${m[1]}`;
    }
    if ((m = /^Reviewing\s+(.+)$/i.exec(s))) {
      return `Revisando ${m[1]}`;
    }

    // Tarefas em execução e contadores de tarefas
    if ((m = /^(\d+)\s+tasks?\s+running$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'tarefa em execução' : 'tarefas em execução'}`;
    }
    if ((m = /^(\d+)\s+tasks?\s+active$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'tarefa ativa' : 'tarefas ativas'}`;
    }
    if ((m = /^(\d+)\s+tasks?\s+completed$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'tarefa concluída' : 'tarefas concluídas'}`;
    }
    if ((m = /^(\d+)\s+tasks?\s+failed$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'tarefa falhou' : 'tarefas falharam'}`;
    }
    if ((m = /^(\d+)\s+tasks?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'tarefa' : 'tarefas'}`;
    }
    if ((m = /^Tasks \((\d+)\)$/i.exec(s))) return `Tarefas (${m[1]})`;
    if ((m = /^Task \((\d+)\)$/i.exec(s))) return `Tarefa (${m[1]})`;
    if (/^No tasks running$/i.test(s)) return "Nenhuma tarefa em execução";
    if (/^Task running\.\.\.$/i.test(s)) return "Tarefa em execução...";
    if (/^Task running$/i.test(s)) return "Tarefa em execução";
    if (/^Tasks running\.\.\.$/i.test(s)) return "Tarefas em execução...";
    if (/^Tasks running$/i.test(s)) return "Tarefas em execução";

    // Status de tarefas e ferramentas em colapsáveis e cabeçalhos
    if (/^Agent finished$/i.test(s)) {
      return "O agente concluiu a tarefa";
    }
    if ((m = /^Agent finished:\s*(.*)$/i.exec(s))) {
      return `O agente concluiu: ${m[1]}`;
    }
    if ((m = /^(.+?)\s+finished$/i.exec(s))) {
      return `${m[1]} concluído`;
    }
    if ((m = /^(.+?)\s+was canceled$/i.exec(s))) {
      return `${m[1]} foi cancelado`;
    }
    if ((m = /^(.+?)\s+was cancelled$/i.exec(s))) {
      return `${m[1]} foi cancelado`;
    }
    if ((m = /^(.+?)\s+failed$/i.exec(s))) {
      return `${m[1]} falhou`;
    }

    // Mensagens de saída e resultados de tarefas
    if (/^Task id [^\n]+ (?:finished|was canceled|was cancelled|failed)/i.test(s)) {
      return s
        .replace(/Task id ["'](.+?)["'] finished with result:/gi, 'Tarefa id "$1" concluída com o resultado:')
        .replace(/Task id ["'](.+?)["'] was canceled with result:/gi, 'Tarefa id "$1" foi cancelada com o resultado:')
        .replace(/Task id ["'](.+?)["'] was cancelled with result:/gi, 'Tarefa id "$1" foi cancelada com o resultado:')
        .replace(/Task id ["'](.+?)["'] failed with result:/gi, 'Tarefa id "$1" falhou com o resultado:')
        .replace(/The command exited with code (\d+)\.?/gi, 'O comando encerrou com o código $1.')
        .replace(/Stdout:/gi, 'Saída padrão:')
        .replace(/Stderr:/gi, 'Erro padrão:');
    }
    if ((m = /^Task id ["'](.+?)["'] finished with result:?$/i.exec(s))) {
      return `Tarefa id "${m[1]}" concluída com o resultado:`;
    }
    if ((m = /^Task id ["'](.+?)["'] was canceled(?: with result:?)?$/i.exec(s))) {
      return `Tarefa id "${m[1]}" foi cancelada com o resultado:`;
    }
    if ((m = /^Task id ["'](.+?)["'] was cancelled(?: with result:?)?$/i.exec(s))) {
      return `Tarefa id "${m[1]}" foi cancelada com o resultado:`;
    }
    if ((m = /^Task id ["'](.+?)["'] failed(?: with result:?)?$/i.exec(s))) {
      return `Tarefa id "${m[1]}" falhou com o resultado:`;
    }
    if ((m = /^The command exited with code (\d+)\.?$/i.exec(s))) {
      return `O comando encerrou com o código ${m[1]}.`;
    }
    if ((m = /^The command was canceled\.?$/i.exec(s))) {
      return "O comando foi cancelado.";
    }
    if ((m = /^Task Description:\s*(.+)$/i.exec(s))) {
      return `Descrição da tarefa: ${m[1]}`;
    }

    if ((m = /^Tools \((\d+)\)$/.exec(s))) return `Ferramentas (${m[1]})`;
    if ((m = /^Generation Steps \((\d+)\)$/.exec(s))) return `Etapas de geração (${m[1]})`;
    if ((m = /^Message History \((\d+)\)$/.exec(s))) return `Histórico de mensagens (${m[1]})`;
    if ((m = /^Mark (\d+) conversations? as read$/.exec(s))) return `Marcar ${m[1]} ${m[1] === '1' ? 'conversa como lida' : 'conversas como lidas'}`;
    if ((m = /^(\d+) agents? running$/.exec(s))) return `${m[1]} ${m[1] === '1' ? 'agente em execução' : 'agentes em execução'}`;
    if (s === "No agents running") return "Nenhum agente em execução";
    if ((m = /^(\d+) files? changed$/.exec(s))) return `${m[1]} ${m[1] === '1' ? 'arquivo alterado' : 'arquivos alterados'}`;

    // Contadores de ferramentas MCP ativadas e desativadas (ex: "> 30 tools enabled", "1 tool enabled", "tools disabled")
    if ((m = /^([><≥≤]?\s*)(\d+)\s+tools?\s+enabled$/i.exec(s))) {
      const prefix = m[1] ? m[1].trim() + " " : "";
      const count = m[2];
      const word = count === "1" ? "ferramenta ativada" : "ferramentas ativadas";
      return `${prefix}${count} ${word}`;
    }
    if ((m = /^([><≥≤]?\s*)(\d+)\s+tools?\s+disabled$/i.exec(s))) {
      const prefix = m[1] ? m[1].trim() + " " : "";
      const count = m[2];
      const word = count === "1" ? "ferramenta desativada" : "ferramentas desativadas";
      return `${prefix}${count} ${word}`;
    }

    // Erros de Proxy MCP e credenciais ADC
    if (/\[MCP Proxy Error\]/i.test(s) || /No ADC credentials found/i.test(s)) {
      return s
        .replace(/Error:\s*\[MCP Proxy Error\]/gi, "Erro: [Erro no Proxy MCP]")
        .replace(/\[MCP Proxy Error\]/gi, "[Erro no Proxy MCP]")
        .replace(/No ADC credentials found\.?\s*Please run\s+gcloud auth application-default login,\s*or retry your request\.{0,3}/gi,
          'Nenhuma credencial ADC encontrada. Execute "gcloud auth application-default login" ou tente novamente.')
        .replace(/:\s*calling\s+"([^"]+)":/gi, ': ao chamar "$1":');
    }

    // Quota patterns
    function resolveLimitName(lim) {
      const l = (lim || '').toLowerCase().trim();
      if (l === 'weekly') return 'semanal';
      if (l === '5-hour' || l === 'five hour' || l === 'five-hour') return 'de 5 horas';
      if (l === 'daily') return 'diário';
      if (l === 'monthly') return 'mensal';
      return lim;
    }

    // Limites de modelos específicos (ex: Gemini 4 Argon Weekly Limit)
    if ((m = /^(.+?)\s+(Weekly|5-Hour|Five Hour|Daily|Monthly)\s+Limit(\s+Remaining)?$/i.exec(s))) {
      const model = m[1].trim();
      const period = m[2].toLowerCase();
      const hasRemaining = !!m[3];
      let periodPt = 'semanal';
      if (period.includes('5-hour') || period.includes('five hour')) periodPt = 'de 5 horas';
      else if (period.includes('daily')) periodPt = 'diário';
      else if (period.includes('monthly')) periodPt = 'mensal';
      
      const remainingPt = hasRemaining ? ' restante' : '';
      return `Limite ${periodPt}${remainingPt} do ${model}`;
    }

    if ((m = /^(Weekly|5-Hour|Five Hour|Daily|Monthly)\s+Limit(\s+Remaining)?$/i.exec(s))) {
      const period = m[1].toLowerCase();
      const hasRemaining = !!m[2];
      let periodPt = 'semanal';
      if (period.includes('5-hour') || period.includes('five hour')) periodPt = 'de 5 horas';
      else if (period.includes('daily')) periodPt = 'diário';
      else if (period.includes('monthly')) periodPt = 'mensal';
      
      const remainingPt = hasRemaining ? ' restante' : '';
      return `Limite ${periodPt}${remainingPt}`;
    }

    if ((m = /^You have used some of your (.+?) limit, it (?:will )?(?:fully )?refresh(?:es)? in (.+?)\.?$/i.exec(s))) {
      const limitType = resolveLimitName(m[1]);
      return `Você usou parte do seu limite ${limitType}; ele será totalmente renovado em ${translateDuration(m[2])}.`;
    }
    if ((m = /^You have reached your (.+?) limit, it (?:will )?(?:fully )?refresh(?:es)? in (.+?)\.?$/i.exec(s))) {
      const limitType = resolveLimitName(m[1]);
      return `Você atingiu o seu limite ${limitType}; ele será totalmente renovado em ${translateDuration(m[2])}.`;
    }
    if ((m = /^You have hit your (.+?) limit, it (?:will )?(?:fully )?refresh(?:es)? in (.+?)\. If on a supported paid plan, you can use AI credits in the interim( or upgrade to a higher tier)?\.?$/i.exec(s))) {
      const limitType = resolveLimitName(m[1]);
      const upgrade = m[3] ? " ou fazer upgrade para um plano superior." : ".";
      return `Você atingiu o seu limite ${limitType}; ele será renovado em ${translateDuration(m[2])}. Se estiver em um plano pago compatível, você poderá usar créditos de IA nesse período${upgrade}`;
    }
    if ((m = /^You have hit your (.+?) limit, (?:so )?the (.+?) limit does not currently apply\. Your (.+?) limit will (?:fully )?refresh(?:es)? in (.+?)\.?$/i.exec(s))) {
      const l1 = resolveLimitName(m[1]);
      const l2 = resolveLimitName(m[2]);
      const l3 = resolveLimitName(m[3]);
      return `Você atingiu o seu limite ${l1}, portanto o limite ${l2} não se aplica no momento. Seu limite ${l3} será totalmente renovado em ${translateDuration(m[4])}.`;
    }
    if ((m = /^You have hit your (.+?) limit, it (?:will )?(?:fully )?refresh(?:es)? in (.+?)\.?$/i.exec(s))) {
      const limitType = resolveLimitName(m[1]);
      return `Você atingiu o seu limite ${limitType}; ele será totalmente renovado em ${translateDuration(m[2])}.`;
    }
    if ((m = /^(?:Resets|Refreshes)\s+in\s+(.+)$/i.exec(s))) {
      let rest = translateDuration(m[1])
        .replace(/<1m\b/gi, '<1min')
        .replace(/(\d+)d\b/gi, '$1d')
        .replace(/(\d+)h\b/gi, '$1h')
        .replace(/(\d+)m\b/gi, '$1min');
      return `Reinicia em ${rest}`;
    }

    // Credits & Account
    if ((m = /^Available AI Credits:\s*(.+)$/.exec(s))) {
      return `Créditos de IA disponíveis: ${m[1]}`;
    }
    if ((m = /^Your Plan:\s*(.+)$/.exec(s))) {
      return `Seu plano: ${m[1]}`;
    }
    if ((m = /^Project ID:\s*(.+)$/.exec(s))) {
      return `ID do projeto: ${m[1]}`;
    }
    if ((m = /^Shared with:\s*(.+)$/.exec(s))) {
      return `Compartilhado com: ${m[1]}`;
    }
    if ((m = /^Send feedback as\s+(.+)$/.exec(s))) {
      return `Enviar feedback como ${m[1]}`;
    }

    // Notificações e avisos de disponibilidade do Gemini 4 Argon e modelos avançados
    if ((m = /^Gemini 4 Argon is (?:currently\s+|now\s+)?available to (?:the\s+)?(.+?)\s+(?:plan\s+)?subscribers(\.?)?$/i.exec(s))) {
      const plans = m[1].toLowerCase();
      const dot = m[2] || '';
      const isNow = /is\s+now/i.test(s);
      const adv = isNow ? 'já ' : 'atualmente ';
      if (plans.includes('ultra') && plans.includes('pro')) {
        if (plans.includes('paid pro') || plans.includes('pro pago')) {
          return `O Gemini 4 Argon ${adv}está disponível para assinantes dos planos Ultra e Pro pago${dot}`;
        }
        if (plans.includes('paid') && plans.startsWith('paid pro')) {
          return `O Gemini 4 Argon ${adv}está disponível para assinantes dos planos pagos Pro e Ultra${dot}`;
        }
        return `O Gemini 4 Argon ${adv}está disponível para assinantes dos planos Pro e Ultra${dot}`;
      } else if (plans.includes('ultra')) {
        const isPaid = plans.includes('paid');
        return isPaid
          ? `O Gemini 4 Argon ${adv}está disponível para assinantes do plano pago Ultra${dot}`
          : `O Gemini 4 Argon ${adv}está disponível para assinantes do plano Ultra${dot}`;
      } else if (plans.includes('pro')) {
        const isPaid = plans.includes('paid');
        return isPaid
          ? `O Gemini 4 Argon ${adv}está disponível para assinantes do plano pago Pro${dot}`
          : `O Gemini 4 Argon ${adv}está disponível para assinantes do plano Pro${dot}`;
      }
    }
    if ((m = /^Gemini 4 Argon is (?:currently\s+|now\s+)?available (?:on|for) (?:the\s+)?(.+?)\s+(?:plans?|subscribers?)(\.?)?$/i.exec(s))) {
      const plans = m[1].toLowerCase();
      const dot = m[2] || '';
      const isNow = /is\s+now/i.test(s);
      const adv = isNow ? 'já ' : 'atualmente ';
      if (plans.includes('ultra') && plans.includes('pro')) {
        if (plans.includes('paid pro')) {
          return `O Gemini 4 Argon ${adv}está disponível nos planos Ultra e Pro pago${dot}`;
        }
        return `O Gemini 4 Argon ${adv}está disponível nos planos Pro e Ultra${dot}`;
      } else if (plans.includes('ultra')) {
        return `O Gemini 4 Argon ${adv}está disponível no plano Ultra${dot}`;
      } else if (plans.includes('pro')) {
        return `O Gemini 4 Argon ${adv}está disponível no plano Pro${dot}`;
      }
    }
    if ((m = /^Gemini 4 Argon is (?:currently\s+|now\s+)?available exclusively to (?:the\s+)?(.+?)\s+(?:plan\s+)?subscribers(\.?)?$/i.exec(s))) {
      const plans = m[1].toLowerCase();
      const dot = m[2] || '';
      const isNow = /is\s+now/i.test(s);
      const adv = isNow ? 'já ' : 'atualmente ';
      if (plans.includes('ultra') && plans.includes('pro')) {
        if (plans.includes('paid pro')) {
          return `O Gemini 4 Argon ${adv}está disponível exclusivamente para assinantes dos planos Ultra e Pro pago${dot}`;
        }
        return `O Gemini 4 Argon ${adv}está disponível exclusivamente para assinantes dos planos Pro e Ultra${dot}`;
      } else if (plans.includes('ultra')) {
        return `O Gemini 4 Argon ${adv}está disponível exclusivamente para assinantes do plano Ultra${dot}`;
      } else if (plans.includes('pro')) {
        return `O Gemini 4 Argon ${adv}está disponível exclusivamente para assinantes do plano Pro${dot}`;
      }
    }
    if ((m = /^Upgrade to (Ultra|Pro) to (?:access|try|use) Gemini 4 Argon(\.?)?$/i.exec(s))) {
      const dot = m[2] || '';
      return `Faça upgrade para o ${m[1]} para acessar o Gemini 4 Argon${dot}`;
    }
    if ((m = /^Gemini 4 Argon requires an? (Ultra|Pro) (?:plan|subscription)(\.?)?$/i.exec(s))) {
      const dot = m[2] || '';
      return `O Gemini 4 Argon requer uma assinatura do plano ${m[1]}${dot}`;
    }
    if ((m = /^Access Gemini 4 Argon with an? (Ultra|Pro) plan(\.?)?$/i.exec(s))) {
      const dot = m[2] || '';
      return `Acesse o Gemini 4 Argon com um plano ${m[1]}${dot}`;
    }
    if (/^Gemini 4 Argon is (?:now\s+)?available(\.?)?$/i.test(s)) {
      const dot = s.endsWith('.') ? '.' : '';
      return `O Gemini 4 Argon está disponível${dot}`;
    }
    if (/^Gemini 4 Argon is currently available/i.test(s)) {
      return s
        .replace(/Gemini 4 Argon is currently available to Ultra and paid Pro plan subscribers\.?/gi, 'O Gemini 4 Argon está disponível atualmente para assinantes dos planos Ultra e Pro pago.')
        .replace(/Gemini 4 Argon is currently available to paid Pro and Ultra plan subscribers\.?/gi, 'O Gemini 4 Argon está disponível atualmente para assinantes dos planos pagos Pro e Ultra.')
        .replace(/Gemini 4 Argon is currently available to Ultra plan subscribers\.?/gi, 'O Gemini 4 Argon está disponível atualmente para assinantes do plano Ultra.')
        .replace(/Gemini 4 Argon is currently available to Ultra subscribers\.?/gi, 'O Gemini 4 Argon está disponível atualmente para assinantes do plano Ultra.')
        .replace(/Gemini 4 Argon is currently available on Ultra plans?\.?/gi, 'O Gemini 4 Argon está disponível atualmente nos planos Ultra.');
    }

    // Modified in project / Outside of project
    if ((m = /^Modified in (?:Outside of [Pp]roject|outside-of-project)$/i.exec(s))) {
      return "Modificado fora do projeto";
    }
    if ((m = /^Modificado em Fora d[eo] projeto$/i.exec(s))) {
      return "Modificado fora do projeto";
    }
    if ((m = /^(.+?)\.?\s*(?:Modified in Outside of [Pp]roject|Modificado em Fora d[eo] projeto)$/i.exec(s))) {
      const base = translateString(m[1]) || m[1];
      return `${base.replace(/\.+$/, '')}. Modificado fora do projeto`;
    }
    if ((m = /^Modified in (\d+) projects?$/i.exec(s))) {
      return `Modificado em ${m[1]} ${m[1] === '1' ? 'projeto' : 'projetos'}`;
    }
    if ((m = /^Modified in (.+)$/i.exec(s))) {
      const proj = m[1].trim();
      if (/^outside of project$/i.test(proj)) return "Modificado fora do projeto";
      return `Modificado em ${proj}`;
    }
    if ((m = /^(\d+) projects?$/.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'projeto' : 'projetos'}`;
    }
    if ((m = /^(\d+) tools?$/.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'ferramenta' : 'ferramentas'}`;
    }

    // Feature gating & Developer
    if ((m = /^gates (.+) \+(\d+) more$/.exec(s))) {
      return `controla ${m[1]} e mais ${m[2]}`;
    }
    if ((m = /^gates (.+)$/.exec(s))) {
      return `controla ${m[1]}`;
    }
    if ((m = /^Reset (\d+) override(s)?$/.exec(s))) {
      return `Redefinir ${m[1]} substituição${m[1] === '1' ? '' : 'ões'}`;
    }
    if ((m = /^Active environment:\s*os=(.+)$/.exec(s))) {
      return `Ambiente ativo: os=${m[1]}`;
    }

    
    // Media and date/time formatting (24h format and day-of-week translation)
    if ((m = /^(?:Media|Mídia)\s*\((.+)\)$/i.exec(s))) {
      return `Mídia (${formatDateTimePtBr(m[1])})`;
    }
    if (/^(?:Today|Yesterday|Tomorrow|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/i.test(s)) {
      return formatDateTimePtBr(s);
    }
    if (/^\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM)$/i.test(s)) {
      return formatDateTimePtBr(s);
    }
    // Version dynamic labels
    if ((m = /^Version\s+(.+)$/i.exec(s))) {
      return `Versão ${m[1]}`;
    }
    if ((m = /^Version:\s*(.+)$/i.exec(s))) {
      return `Versão: ${m[1]}`;
    }

    // Additional external link and workspace dynamic labels
    if ((m = /^Opens external link:\s*(.+)$/i.exec(s))) {
      return `Abre link externo: ${m[1]}`;
    }
    if ((m = /^Current workspace:\s*(.+)$/i.exec(s))) {
      return `Espaço de trabalho atual: ${m[1]}`;
    }
    if ((m = /^Select model,\s*current(?:ly)?:\s*(.+)$/i.exec(s))) {
      let model = m[1].trim();
      const effortMap = { thinking: "Raciocínio", low: "Baixo", medium: "Médio", high: "Alto", max: "Máximo" };
      model = model.replace(/\b(Thinking|Low|Medium|High|Max)\b/gi, (match) => effortMap[match.toLowerCase()] || match);
      return `Selecionar modelo, atual: ${model}`;
    }
    if ((m = /^Load earlier messages,\s*showing\s+(\d+)\s+of\s+(\d+)$/i.exec(s))) {
      return `Carregar mensagens anteriores, exibindo ${m[1]} de ${m[2]}`;
    }

    // MCP
    if ((m = /^No MCP servers found for ["']?(.+?)["']?$/.exec(s))) {
      return `Nenhum servidor MCP encontrado para "${m[1]}"`;
    }
    if ((m = /^mcp\s+tools?$/i.exec(s))) {
      if (s === 'mcp tools') return 'ferramentas MCP';
      if (s === 'mcp tool') return 'ferramenta MCP';
      return /tools$/i.test(s) ? 'Ferramentas MCP' : 'Ferramenta MCP';
    }
    if ((m = /^mcp\s+tools?\s*\((.+?)\)$/i.exec(s))) {
      const isPlural = /tools/i.test(m[0]);
      return `${isPlural ? 'Ferramentas MCP' : 'Ferramenta MCP'} (${m[1]})`;
    }
    if ((m = /^mcp\s+tools?:\s*(.+)$/i.exec(s))) {
      const isPlural = /tools/i.test(m[0]);
      return `${isPlural ? 'Ferramentas MCP' : 'Ferramenta MCP'}: ${m[1]}`;
    }
    if ((m = /^mcp\s+servers?$/i.exec(s))) {
      if (s === 'mcp servers') return 'servidores MCP';
      if (s === 'mcp server') return 'servidor MCP';
      return /servers$/i.test(s) ? 'Servidores MCP' : 'Servidor MCP';
    }
    if ((m = /^mcp\s+servers?\s*\((.+?)\)$/i.exec(s))) {
      const isPlural = /servers/i.test(m[0]);
      return `${isPlural ? 'Servidores MCP' : 'Servidor MCP'} (${m[1]})`;
    }

    // Prompts de comandos MCP (menu slash "/")
    if ((m = /^Use this command to deploy resources to Firebase\.?$/i.exec(s))) {
      return "Use este comando para implantar recursos no Firebase.";
    }
    if ((m = /^Use this command to set up Firebase services, like backend and AI features\.?$/i.exec(s))) {
      return "Use este comando para configurar serviços do Firebase, como back-end e recursos de IA.";
    }
    if ((m = /^Use this command to access a Firebase application's Crashlytics data\.?$/i.exec(s))) {
      return "Use este comando para acessar os dados do Crashlytics de um aplicativo Firebase.";
    }
    if ((m = /^Generate secure Firebase Firestore Security Rules and corresponding unit tests for your project\.?$/i.exec(s))) {
      return "Gere regras de segurança seguras do Firebase Firestore e os testes unitários correspondentes para seu projeto.";
    }
    if ((m = /^Generate secure Firebase Storage Security Rules and corresponding unit tests for your project\.?$/i.exec(s))) {
      return "Gere regras de segurança seguras do Firebase Storage e os testes unitários correspondentes para seu projeto.";
    }
    if ((m = /^Run a test with the Firebase App Testing agent\.?$/i.exec(s))) {
      return "Execute um teste com o agente de testes de aplicativos do Firebase.";
    }
    if ((m = /^Generate or update your Firebase SQL Connect schema\.?$/i.exec(s))) {
      return "Gere ou atualize seu esquema do Firebase SQL Connect.";
    }
    if ((m = /^Guide for calling the Lovable public API directly over HTTPS/i.exec(s))) {
      if (/errors,\s*a(?:\.\.\.|…)$/i.test(s)) {
        return "Guia para chamar a API pública do Lovable diretamente via HTTPS — autenticação, paginação, erros, a...";
      }
      return "Guia para chamar a API pública do Lovable diretamente via HTTPS — autenticação, paginação, erros e início rápido com fetch para gerenciar e publicar projetos";
    }
    if ((m = /^Former name of api_guide; returns the same public API guide\.?$/i.exec(s))) {
      return "Nome anterior de api_guide; retorna o mesmo guia da API pública.";
    }
    if ((m = /^How to build apps with Lovable/i.exec(s))) {
      if (/integrations,\s*d(?:\.\.\.|…)$/i.test(s)) {
        return "Como criar aplicativos com o Lovable — abrange criação de projetos, criação de prompts eficazes, integrações, d...";
      }
      return "Como criar aplicativos com o Lovable — abrange criação de projetos, criação de prompts eficazes, integrações, implantação e fluxos de iteração";
    }

    // Regras (Rules) e previews de regras
    if ((m = /^#?\s*Proactive Flutter Hot Reload Rule/i.exec(s))) {
      if (/\.\.\.|…/.test(s)) {
        return "# Regra Proativa de Hot Reload no Flutter Sempre que você editar ou modificar qualquer arquivo `.dart` em `lib/` neste projet...";
      }
      if (/Whenever you edit or modify/i.test(s)) {
        return "# Regra Proativa de Hot Reload no Flutter Sempre que você editar ou modificar qualquer arquivo `.dart` em `lib/` neste projeto:";
      }
      return "# Regra Proativa de Hot Reload no Flutter";
    }
    if ((m = /^Toggle rule\s+(.+)$/i.exec(s))) {
      return `Alternar regra ${m[1]}`;
    }
    if ((m = /^Delete rule\s+(.+)$/i.exec(s))) {
      return `Excluir regra ${m[1]}`;
    }


    // Queued message shortcut tooltips
    if ((m = /^(.+?)\s+Queues after the turn$/i.exec(s))) {
      return `${m[1]} Coloca na fila após o turno`;
    }
    if ((m = /^(.+?)\s+Sends immediately$/i.exec(s))) {
      return `${m[1]} Envia imediatamente`;
    }
    if ((m = /^(.+?)\s+On empty prompt,\s*sends next in queue$/i.exec(s))) {
      return `${m[1]} Com o prompt vazio, envia a próxima da fila`;
    }

    // Active and archived conversation counts
    function resolveConvCount(str) {
      if (!str) return str;
      const t = str.trim();
      let match;
      if ((match = /^(\d+)\s+active\s+conversations?\s+and\s+(\d+)\s+archived\s+conversations?$/i.exec(t))) {
        const act = match[1] === "1" ? "1 conversa ativa" : `${match[1]} conversas ativas`;
        const arc = match[2] === "1" ? "1 conversa arquivada" : `${match[2]} conversas arquivadas`;
        return `${act} e ${arc}`;
      }
      if ((match = /^(\d+)\s+active\s+conversations?$/i.exec(t))) {
        return match[1] === "1" ? "1 conversa ativa" : `${match[1]} conversas ativas`;
      }
      if ((match = /^(\d+)\s+archived\s+conversations?$/i.exec(t))) {
        return match[1] === "1" ? "1 conversa arquivada" : `${match[1]} conversas arquivadas`;
      }
      return str;
    }

    if ((m = /^(\d+)\s+active\s+conversations?\s+and\s+(\d+)\s+archived\s+conversations?$/i.exec(s))) {
      const act = m[1] === "1" ? "1 conversa ativa" : `${m[1]} conversas ativas`;
      const arc = m[2] === "1" ? "1 conversa arquivada" : `${m[2]} conversas arquivadas`;
      return `${act} e ${arc}`;
    }
    if ((m = /^(\d+)\s+active\s+conversations?$/i.exec(s))) {
      return m[1] === "1" ? "1 conversa ativa" : `${m[1]} conversas ativas`;
    }
    if ((m = /^(\d+)\s+archived\s+conversations?$/i.exec(s))) {
      return m[1] === "1" ? "1 conversa arquivada" : `${m[1]} conversas arquivadas`;
    }
    if ((m = /^Search Across Conversations(\.{3})?$/i.exec(s))) {
      return `Pesquisar em todas as conversas${m[1] || ''}`;
    }
    if ((m = /^View archived in the sidebar\s*\((.*)$/i.exec(s))) {
      return `Veja as arquivadas na barra lateral (${m[1]}`;
    }
    if ((m = /^View archived in the sidebar(.*)$/i.exec(s))) {
      return `Veja as arquivadas na barra lateral${m[1]}`;
    }
    if ((m = /^(?:Excluir permanentemente|Permanently delete)\s+(.+?)\s+(?:including|incluindo)\s+(.+?)\.?$/i.exec(s))) {
      const trCount = resolveConvCount(m[2]);
      return `Excluir permanentemente ${m[1]} incluindo ${trCount}.`;
    }
    if ((m = /^Are you sure you want to delete the (project|workspace)\s+(.+?)\?$/i.exec(s))) {
      const t = m[1].toLowerCase() === "workspace" ? "espaço de trabalho" : "projeto";
      return `Tem certeza de que deseja excluir o ${t} ${m[2]}?`;
    }
    if ((m = /^This will permanently delete\s+(.+?)\s+within it\.?$/i.exec(s))) {
      const trCount = resolveConvCount(m[1]);
      return `Isso excluirá permanentemente ${trCount} dentro dele.`;
    }
    if ((m = /^(Project|Workspace|Conversation)\s+deleted\.?$/i.exec(s))) {
      const t = m[1].toLowerCase() === "workspace" ? "Espaço de trabalho excluído" : (m[1].toLowerCase() === "conversation" ? "Conversa excluída" : "Projeto excluído");
      return s.endsWith('.') ? `${t}.` : t;
    }
    if ((m = /^(Project|Workspace|Conversation)\s+(.+?)\s+deleted\.?$/i.exec(s))) {
      const t = m[1].toLowerCase() === "workspace" ? "Espaço de trabalho" : (m[1].toLowerCase() === "conversation" ? "Conversa" : "Projeto");
      return `${t} ${m[2]} excluído.`;
    }
    if ((m = /^Deleted\s+(project|workspace|conversation)\s+(.+?)\.?$/i.exec(s))) {
      const t = m[1].toLowerCase() === "workspace" ? "Espaço de trabalho" : (m[1].toLowerCase() === "conversation" ? "Conversa" : "Projeto");
      return `${t} ${m[2]} excluído.`;
    }

    // Breakdown & Tools
    if ((m = /^Show\s+(\d+)\s+breakdowns?$/i.exec(s))) {
      return `Mostrar ${m[1]} ${m[1] === '1' ? 'detalhamento' : 'detalhamentos'}`;
    }
    if ((m = /^Hide\s+(\d+)\s+breakdowns?$/i.exec(s))) {
      return `Ocultar ${m[1]} ${m[1] === '1' ? 'detalhamento' : 'detalhamentos'}`;
    }
    if ((m = /^(\d+)\s+tools?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'ferramenta' : 'ferramentas'}`;
    }
    if ((m = /^(\d+)\s+demoted$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'rebaixada' : 'rebaixadas'}`;
    }
    if ((m = /^(\d+)\s+excluded$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'excluído' : 'excluídos'}`;
    }
    if ((m = /^(\d+)\s+tools?\s+excluded$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'ferramenta excluída' : 'ferramentas excluídas'}`;
    }

    // Token budget explanations
    if ((m = /^Exceeded the rules token budget\.\s*Full rule content\s*\((.+?)\)\s*was replaced with a lightweight file-path pointer in context\.?$/i.exec(s))) {
      return `Excedeu o limite de tokens de regras. O conteúdo completo da regra (${m[1]}) foi substituído por um ponteiro leve de caminho de arquivo no contexto.`;
    }
    if ((m = /^All tools in this MCP server\s*\((.+?)\)\s*exceeded the customization budget and were excluded from context\.?$/i.exec(s))) {
      return `Todas as ferramentas neste servidor MCP (${m[1]}) excederam o limite de personalização e foram excluídas do contexto.`;
    }
    if ((m = /^(\d+)\s+tools?\s+in this MCP server\s*\((.+?)\)\s*exceeded the customization budget and were excluded from context\.?$/i.exec(s))) {
      const trTool = m[1] === '1' ? 'ferramenta' : 'ferramentas';
      return `${m[1]} ${trTool} neste servidor MCP (${m[2]}) excederam o limite de personalização e foram excluídas do contexto.`;
    }
    if ((m = /^Exceeded the customization token budget\s*\((.+?)\)\s*and was excluded from context\.?$/i.exec(s))) {
      return `Excedeu o limite de tokens de personalização (${m[1]}) e foi excluído do contexto.`;
    }
    if ((m = /^(\d+)\s+rules?\s+exceeded the rules budget and (?:was|were) demoted from full inline content to a file-path pointer\.?$/i.exec(s))) {
      const trRules = m[1] === '1' ? 'regra excedeu o limite de regras e foi rebaixada' : 'regras excederam o limite de regras e foram rebaixadas';
      return `${m[1]} ${trRules} do conteúdo embutido completo para um ponteiro de caminho de arquivo.`;
    }
    if ((m = /^(\d+)\s+items?\s+in\s+(.+?)\s+exceeded the customization budget and (?:was|were) excluded from context\.?$/i.exec(s))) {
      const trItem = m[1] === '1' ? 'item' : 'itens';
      const trVerb = m[1] === '1' ? 'excedeu o limite de personalização e foi excluído' : 'excederam o limite de personalização e foram excluídos';
      return `${m[1]} ${trItem} em ${m[2]} ${trVerb} do contexto.`;
    }

    // Model notices & third party models
    if ((m = /^(.+?)\s+is now available on paid Pro and Ultra plans\.\s*Third-party model access will no longer be available on your current plan starting on\s+(.+?)\.?$/i.exec(s))) {
      let dt = m[2];
      dt = dt.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s*(\d{4})\b/gi, (_, mon, day, yr) => `${day} de ${formatDateTimePtBr(mon).toLowerCase()} de ${yr}`);
      return `O ${m[1]} já está disponível nos planos pagos Pro e Ultra. O acesso a modelos de terceiros não estará mais disponível em seu plano atual a partir de ${dt}.`;
    }
    if ((m = /^Third-party model access will no longer be available on your current plan starting on\s+(.+?)\.?$/i.exec(s))) {
      let dt = m[1];
      dt = dt.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s*(\d{4})\b/gi, (_, mon, day, yr) => `${day} de ${formatDateTimePtBr(mon).toLowerCase()} de ${yr}`);
      return `O acesso a modelos de terceiros não estará mais disponível em seu plano atual a partir de ${dt}.`;
    }
    if ((m = /^(.+?)\s+will be removed from Antigravity on\s+(.+?)\.?$/i.exec(s))) {
      let dt = m[2];
      dt = dt.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s*(\d{4})\b/gi, (_, mon, day, yr) => `${day} de ${formatDateTimePtBr(mon).toLowerCase()} de ${yr}`);
      return `O ${m[1]} será removido do Antigravity em ${dt}.`;
    }
    if ((m = /^(.+?)\s+is currently available to\s+(.+?)\s+plan subscribers\.?$/i.exec(s))) {
      return `O ${m[1]} está disponível atualmente para assinantes do plano ${m[2]}.`;
    }
    if ((m = /^Message queued\.\s*(\d+)\s+messages in queue\.$/i.exec(s))) {
      return `Mensagem na fila. ${m[1]} mensagens na fila.`;
    }
    if ((m = /^(\d+)\s+attachments?$/i.exec(s))) {
      return `${m[1]} ${m[1] === "1" ? "anexo" : "anexos"}`;
    }
    if ((m = /^Configure\s+(.+)$/i.exec(s))) {
      return `Configurar ${m[1]}`;
    }
    if ((m = /^The\s+(.+?)\s+MCP server requires configuration parameters before it can be started\.$/i.exec(s))) {
      return `O servidor MCP ${m[1]} requer parâmetros de configuração antes de poder ser iniciado.`;
    }
    if ((m = /^Low contrast ratio\s*\((.+?)\)\.\s*Text may be hard to read\.?$/i.exec(s))) {
      return `Baixa proporção de contraste (${m[1]}). O texto pode ficar difícil de ler.`;
    }

    // Model effort labels
    if ((m = /^(.+?)\s*\((Low|Medium|High|Max|Thinking)\)$/i.exec(s))) {
      const effortMap = {
        thinking: "Raciocínio",
        low: "Baixo",
        medium: "Médio",
        high: "Alto",
        max: "Máximo"
      };
      const trEffort = effortMap[m[2].toLowerCase()] || m[2];
      return `${m[1]} (${trEffort})`;
    }
    if ((m = /^(.+?)\s+(Low|Medium|High|Max|Thinking)$/i.exec(s))) {
      const effortMap = {
        thinking: "Raciocínio",
        low: "Baixo",
        medium: "Médio",
        high: "Alto",
        max: "Máximo"
      };
      const trEffort = effortMap[m[2].toLowerCase()] || m[2];
      return `${m[1]} ${trEffort}`;
    }
    if ((m = /^(Low|Medium|High|Max|Thinking)$/i.exec(s))) {
      const effortMap = {
        thinking: "Raciocínio",
        low: "Baixo",
        medium: "Médio",
        high: "Alto",
        max: "Máximo"
      };
      return effortMap[m[1].toLowerCase()] || m[1];
    }

    // Plugins Build with Google / Dinâmico
    if ((m = /^Build with (.+?) Plugins$/i.exec(s))) {
      return `Plugins criados com o ${m[1]}`;
    }
    if ((m = /^Build With (.+?) Plugins$/i.exec(s))) {
      return `Plugins criados com o ${m[1]}`;
    }
    if ((m = /^Plugins Build With (.+)$/i.exec(s))) {
      return `Plugins criados com o ${m[1]}`;
    }
    if ((m = /^There are currently no Build with (.+?) plugins available\.?$/i.exec(s))) {
      return `No momento, não há plugins criados com o ${m[1]} disponíveis.`;
    }
    if (/Plugins are packaged collections of skills and MCPs to help the Agent/i.test(s)) {
      return s
        .replace(/Plugins are packaged collections of skills and MCPs to help the Agent in (.+?) work with Google developer products\.?/gi,
          'Os plugins são coleções empacotadas de habilidades e MCPs para ajudar o agente no $1 a trabalhar com produtos de desenvolvimento do Google.')
        .replace(/You can always change your choices in Settings\.?/gi,
          'Você sempre pode alterar suas escolhas nas Configurações.')
        .replace(/You can always change your choices in\s*$/gi,
          'Você sempre pode alterar suas escolhas em');
    }

    // Painel lateral: Filtros Git, Histórico, Skills e Paginação
    if (/^Staged index changes and working tree changes\.?$/i.test(s)) {
      return "Alterações preparadas no índice e na árvore de trabalho";
    }
    if ((m = /^All changes since\s+(.+)$/i.exec(s))) {
      return `Todas as alterações desde ${m[1]}`;
    }
    if ((m = /^Skills?\s+[Uu]sed\s*\(?(\d+)\)?$/i.exec(s))) {
      return `Habilidades usadas ${m[1]}`;
    }
    if ((m = /^Skills?\s+[Uu]sed$/i.exec(s))) {
      return "Habilidades usadas";
    }
    if ((m = /^(?:See|View|Show)\s+all\s*\((.+?)\)$/i.exec(s))) {
      return `Ver tudo (${m[1]})`;
    }
    if ((m = /^(?:See|View|Show)\s+more\s*\((.+?)\)$/i.exec(s))) {
      return `Ver mais (${m[1]})`;
    }
    if (/^(?:See|View|Show)\s+all$/i.test(s)) {
      return "Ver tudo";
    }
    if (/^(?:See|View|Show)\s+more$/i.test(s)) {
      return "Ver mais";
    }

    // Ações de clique em documentação, guias e atalhos (Click to ...)
    if (/^Click to (?:open|view) docs?$/i.test(s)) {
      return "Clique para abrir a documentação";
    }
    if (/^Click to (?:open|view) documentation$/i.test(s)) {
      return "Clique para abrir a documentação";
    }
    if (/^Click to learn more(?: about (.+))?$/i.test(s)) {
      const match = /^Click to learn more(?: about (.+))?$/i.exec(s);
      return match && match[1] ? `Clique para saber mais sobre ${translateString(match[1]) || match[1]}` : "Clique para saber mais";
    }
    if (/^Click to (?:copy|copy url)$/i.test(s)) {
      return s.toLowerCase().includes("url") ? "Clique para copiar a URL" : "Clique para copiar";
    }

    // Configurações de Servidores MCP Dinâmicas (para novos servidores e campos futuros)
    if ((m = /^\(Optional\)\s*(.+)$/i.exec(s))) {
      const trInner = translateString(m[1]) || m[1];
      return `(Opcional) ${trInner}`;
    }
    if ((m = /^\(Required\)\s*(.+)$/i.exec(s))) {
      const trInner = translateString(m[1]) || m[1];
      return `(Obrigatório) ${trInner}`;
    }
    if ((m = /^Your\s+(.+?)\s+(API Key|Token|Personal Access Token)\.?$/i.exec(s))) {
      const lower = m[2].toLowerCase();
      const trType = lower.includes('personal access token') ? 'token de acesso pessoal' : (lower.includes('token') ? 'token' : 'chave de API');
      return `Seu ${trType} do ${m[1]}.`;
    }
    if ((m = /^Your\s+(.+?)\s+API\s+(Key|Token)$/i.exec(s))) {
      return `Sua chave/token de API do ${m[1]}`;
    }
    if ((m = /^Delete\s+(.+?)\s+MCP Server$/i.exec(s))) {
      return `Excluir servidor MCP ${m[1]}`;
    }

    // Ações de Agentes Personalizados e Especializados
    if ((m = /^Toggle\s+(.+)$/i.exec(s))) {
      return `Alternar ${m[1]}`;
    }
    if ((m = /^Delete\s+agent\s+(.+)$/i.exec(s))) {
      return `Excluir agente ${m[1]}`;
    }
    if ((m = /^Duplicate\s+agent\s+(.+)$/i.exec(s))) {
      return `Duplicar agente ${m[1]}`;
    }
    if ((m = /^Edit\s+agent\s+(.+)$/i.exec(s))) {
      return `Editar agente ${m[1]}`;
    }

    // Notificações de Cota e Créditos de IA (Tooltip / Popover / Erro)
    if (s.includes('AI Credits') || s.includes('AI credits') || s.includes('baseline quota') || s.includes('overages') || s.includes('quota will refresh')) {
      let tr = s;
      tr = tr.replace(/You need (at least \d+|more) AI Credits to send messages\./gi, function(match, p1) {
        const trP1 = p1.toLowerCase().includes('more') ? 'mais' : p1.replace(/at least/i, 'pelo menos');
        return 'Você precisa de ' + trP1 + ' créditos de IA para enviar mensagens.';
      });
      tr = tr.replace(/To continue using (.+?) now, purchase more AI Credits\./gi, function(match, model) {
        const trModel = translateString(model.trim()) || model.trim();
        return 'Para continuar usando ' + trModel + ' agora, compre mais créditos de IA.';
      });
      tr = tr.replace(/To continue using this model now, enable AI Credit overages\./gi, 'Para continuar usando este modelo agora, ative os excedentes de créditos de IA.');
      tr = tr.replace(/Your plan's baseline quota will refresh on (.+?)\./gi, function(match, dt) {
        return 'A cota básica do seu plano será renovada em ' + formatDateTimePtBr(dt.trim()) + '.';
      });
      tr = tr.replace(/When toggled on,\s*(.+?)\s*will use your AI credits to fulfill model requests once you're out of model quota\.\s*(.+?)\s*will always use your model quota first before using AI credits\./gi, function(match, p1, p2) {
        return 'Quando ativado, ' + p1 + ' usará seus créditos de IA para atender às solicitações do modelo quando sua cota de modelo acabar. ' + p2 + ' sempre usará sua cota de modelo primeiro antes de usar os créditos de IA.';
      });
      if (tr !== s) {
        return tr;
      }
    }

    // Paginação e abas da interface
    if ((m = /^Load older messages,\s*showing\s*(\d+)\s*of\s*(\d+)$/i.exec(s))) {
      return `Carregar mensagens anteriores, exibindo ${m[1]} de ${m[2]}`;
    }
    if ((m = /^Load older messages$/i.exec(s))) {
      return "Carregar mensagens anteriores";
    }
    if ((m = /^Terminal tab$/i.exec(s))) {
      return "Aba do terminal";
    }

    // Ambiente e Worktree Dinâmicos
    if ((m = /^Environment:\s*(.+)$/i.exec(s))) {
      const trEnv = translateString(m[1]) || m[1];
      return `Ambiente: ${trEnv}`;
    }
    if ((m = /^Select Environment\s*\((.+?)\)$/i.exec(s))) {
      return `Selecionar ambiente (${m[1]})`;
    }
    if ((m = /^Select Worktree\s*\((.+?)\)$/i.exec(s))) {
      return `Selecionar worktree (${m[1]})`;
    }
    if ((m = /^Select Checkout\s*\((.+?)\)$/i.exec(s))) {
      return `Selecionar checkout (${m[1]})`;
    }
    if ((m = /^Local Checkout\s*\((.+?)\)$/i.exec(s))) {
      return `Checkout local (${m[1]})`;
    }
    if ((m = /^Work locally on\s+(.+)$/i.exec(s))) {
      return `Trabalhar localmente em ${m[1]}`;
    }
    if ((m = /^Worktree from\s+(.+)$/i.exec(s))) {
      return `Worktree a partir de ${m[1]}`;
    }
    if ((m = /^Work in\s+(.+)$/i.exec(s))) {
      return `Trabalhar em ${m[1]}`;
    }
    if ((m = /^Automatically create a new (.+?) workspace when the conversation starts$/i.exec(s))) {
      return `Criar automaticamente um novo espaço de trabalho ${m[1]} quando a conversa iniciar`;
    }
    if ((m = /^Automatically create a new (.+?) workspace when the conversation starts,\s*and reuse\s+(.+)$/i.exec(s))) {
      return `Criar automaticamente um novo espaço de trabalho ${m[1]} quando a conversa iniciar e reutilizar ${m[2]}`;
    }
    if ((m = /^Worktree from (.+?),\s*and reuse\s+(.+)$/i.exec(s))) {
      return `Worktree a partir de ${m[1]} e reutilizar ${m[2]}`;
    }
    if ((m = /^Failed to save project branch:\s*(.+)$/i.exec(s))) {
      const trErr = translateString(m[1]) || m[1];
      return `Falha ao salvar branch do projeto: ${trErr}`;
    }
    if ((m = /^Failed to create worktree:\s*(.+)$/i.exec(s))) {
      return `Falha ao criar worktree: ${m[1]}`;
    }
    if ((m = /^No such environment:\s*(.+)$/i.exec(s))) {
      return `Nenhum ambiente encontrado: ${m[1]}`;
    }

    // Avisos de Rede e Desconexão Dinâmicos
    if ((m = /^(?:Connection lost|Lost connection)\.?\s*Reconnecting\.\.\.$/i.exec(s))) {
      return "Conexão perdida. Reconectando...";
    }
    if ((m = /^No internet\.?\s*Agent features may not work\.?$/i.exec(s))) {
      return "Sem internet. Os recursos do agente podem não funcionar.";
    }
    if ((m = /^Lost connection to (.+?)\.?\s*Agent features may not work\.?$/i.exec(s))) {
      return `Conexão perdida com ${m[1]}. Os recursos do agente podem não funcionar.`;
    }

    // Suporte Dinâmico a Plugins Existentes e Novos Plugins Futuros
    if ((m = /^Skills providing tailored instructions for (.+?) development workflows(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Habilidades que fornecem instruções personalizadas para fluxos de desenvolvimento de ${m[1]}${suffix}`;
    }
    if ((m = /^Skills providing tailored instructions for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Habilidades que fornecem instruções personalizadas para ${m[1]}${suffix}`;
    }
    if ((m = /^Skills providing (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Habilidades que fornecem ${m[1]}${suffix}`;
    }
    if ((m = /^Specialized suite of skills for (.+?) on (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[3] || '';
      return `Conjunto especializado de habilidades para ${m[1]} no ${m[2]}${suffix}`;
    }
    if ((m = /^Specialized suite of skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Conjunto especializado de habilidades para ${m[1]}${suffix}`;
    }
    if ((m = /^Suite of skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Conjunto de habilidades para ${m[1]}${suffix}`;
    }
    if ((m = /^Build and prototype location-aware applications with (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Crie e desenvolva protótipos de aplicativos com reconhecimento de localização com o ${m[1]}${suffix}`;
    }
    if ((m = /^Build and prototype (.+?) with (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[3] || '';
      return `Crie e desenvolva protótipos de ${m[1]} com ${m[2]}${suffix}`;
    }
    if ((m = /^Integration skill and tools for (.+?) APIs(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Habilidade de integração e ferramentas para APIs do ${m[1]}${suffix}`;
    }
    if ((m = /^Integration skill and tools for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Habilidade de integração e ferramentas para ${m[1]}${suffix}`;
    }
    if ((m = /^Core tools and knowledge required to develop for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Ferramentas essenciais e conhecimentos necessários para desenvolver para ${m[1]}${suffix}`;
    }
    if ((m = /^Curated collection of agent skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Coleção selecionada de habilidades de agente para ${m[1]}${suffix}`;
    }
    if ((m = /^Curated collection of skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Coleção selecionada de habilidades para ${m[1]}${suffix}`;
    }
    if ((m = /^Collection of agent skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Coleção de habilidades de agente para ${m[1]}${suffix}`;
    }
    if ((m = /^Keep your coding agent up to date with (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Mantenha seu agente de codificação atualizado com ${m[1]}${suffix}`;
    }
    if ((m = /^Reliable automation, in-depth debugging, and performance analysis in (.+?) using (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[3] || '';
      return `Automação confiável, depuração aprofundada e análise de desempenho em ${m[1]} usando ${m[2]}${suffix}`;
    }
    if ((m = /^Prototype, build & run modern apps (?:that users love |users love )?with (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Crie protótipos, desenvolva e execute aplicativos modernos com ${m[1]}${suffix}`;
    }
    if ((m = /^Official documentation, reference guides, and best practices for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Documentação oficial, guias de referência e práticas recomendadas para ${m[1]}${suffix}`;
    }
    if ((m = /^Using the (.+?) to build AI agents(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Uso do ${m[1]} para criar agentes de IA${suffix}`;
    }
    if ((m = /^(?:Provides?|Provide)\s+skills and tools for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Fornece habilidades e ferramentas para ${m[1]}${suffix}`;
    }
    if ((m = /^Tools and skills for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Ferramentas e habilidades para ${m[1]}${suffix}`;
    }
    if ((m = /^(?:Allows?|Allow) the agent to (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Permite que o agente ${m[1]}${suffix}`;
    }
    if ((m = /^(?:Helps?|Help) (?:the )?agent to (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Ajuda o agente a ${m[1]}${suffix}`;
    }
    if ((m = /^(?:A\s+)?plugin for (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Plugin para ${m[1]}${suffix}`;
    }
    if ((m = /^Connects? Antigravity with (.+?)(\.\.\.|…|\.)?$/i.exec(s))) {
      const suffix = m[2] || '';
      return `Conecta o Antigravity com ${m[1]}${suffix}`;
    }


    // Expansões de lista, paginação e contadores no Marketplace e Personalizações (+ See X more / See less)
    if ((m = /^\+?\s*See\s+(\d+)\s+more$/i.exec(s))) {
      return `+ Ver mais ${m[1]}`;
    }
    if ((m = /^See\s+(\d+)\s+more$/i.exec(s))) {
      return `Ver mais ${m[1]}`;
    }
    if ((m = /^See\s+(\d+)\s+more\s+(.+)$/i.exec(s))) {
      const noun = m[2].trim();
      let nounPt = noun;
      if (/^plugins?$/i.test(noun)) nounPt = m[1] === '1' ? 'plugin' : 'plugins';
      else if (/^bundles?$/i.test(noun)) nounPt = m[1] === '1' ? 'pacote' : 'pacotes';
      else if (/^skills?$/i.test(noun)) nounPt = m[1] === '1' ? 'habilidade' : 'habilidades';
      else if (/^rules?$/i.test(noun)) nounPt = m[1] === '1' ? 'regra' : 'regras';
      else if (/^commands?$/i.test(noun)) nounPt = m[1] === '1' ? 'comando' : 'comandos';
      else if (/^agents?$/i.test(noun)) nounPt = m[1] === '1' ? 'agente' : 'agentes';
      else if (/^results?$/i.test(noun)) nounPt = m[1] === '1' ? 'resultado' : 'resultados';
      return `Ver mais ${m[1]} ${nounPt}`;
    }
    if ((m = /^See\s+more\s+in\s+(.+)$/i.exec(s))) {
      const shelf = m[1].trim();
      let shelfPt = shelf;
      if (/^bundles$/i.test(shelf)) shelfPt = 'Pacotes';
      else if (/^plugins$/i.test(shelf)) shelfPt = 'Plugins';
      else if (/^skills$/i.test(shelf)) shelfPt = 'Habilidades';
      return `Ver mais em ${shelfPt}`;
    }
    if ((m = /^See\s+less\s+in\s+(.+)$/i.exec(s))) {
      const shelf = m[1].trim();
      let shelfPt = shelf;
      if (/^bundles$/i.test(shelf)) shelfPt = 'Pacotes';
      else if (/^plugins$/i.test(shelf)) shelfPt = 'Plugins';
      else if (/^skills$/i.test(shelf)) shelfPt = 'Habilidades';
      return `Ver menos em ${shelfPt}`;
    }
    if ((m = /^See\s+more\s+(.+)$/i.exec(s))) {
      const noun = m[1].trim();
      let nounPt = noun;
      if (/^plugins?$/i.test(noun)) nounPt = 'plugins';
      else if (/^bundles?$/i.test(noun)) nounPt = 'pacotes';
      else if (/^skills?$/i.test(noun)) nounPt = 'habilidades';
      else if (/^results?$/i.test(noun)) nounPt = 'resultados';
      return `Ver mais ${nounPt}`;
    }
    if ((m = /^(\d+)\s+matching\s+(bundles?|plugins?|skills?)$/i.exec(s))) {
      const count = m[1];
      const type = m[2].toLowerCase();
      if (type.startsWith('bundle')) {
        return `${count} ${count === '1' ? 'pacote correspondente' : 'pacotes correspondentes'}`;
      }
      if (type.startsWith('plugin')) {
        return `${count} ${count === '1' ? 'plugin correspondente' : 'plugins correspondentes'}`;
      }
      if (type.startsWith('skill')) {
        return `${count} ${count === '1' ? 'habilidade correspondente' : 'habilidades correspondentes'}`;
      }
    }
    if ((m = /^Add\s+(\d+)\s+(plugins?|skills?)\s+from\s+(.+)$/i.exec(s))) {
      const count = m[1];
      const type = m[2].toLowerCase().startsWith('plugin') ? (count === '1' ? 'plugin' : 'plugins') : (count === '1' ? 'habilidade' : 'habilidades');
      return `Adicionar ${count} ${type} de ${m[3]}`;
    }
    if ((m = /^No\s+plugins?\s+found\s+for\s+"([^"]+)"\.?$/i.exec(s))) {
      return `Nenhum plugin encontrado para "${m[1]}".`;
    }
    if ((m = /^No\s+cloud\s+plugins?\s+found\s+for\s+"([^"]+)"\.?$/i.exec(s))) {
      return `Nenhum plugin na nuvem encontrado para "${m[1]}".`;
    }
    if ((m = /^Search\s+for\s+"([^"]+)"\s+in\s+the\s+Marketplace$/i.exec(s))) {
      return `Pesquisar "${m[1]}" no Marketplace`;
    }
    if ((m = /^No\s+plugin\s+found\s+for\s+(.+?)\.?$/i.exec(s))) {
      return `Nenhum plugin encontrado para ${m[1]}.`;
    }
    if ((m = /^No\s+bundle\s+found\s+for\s+(.+?)\.?$/i.exec(s))) {
      return `Nenhum pacote encontrado para ${m[1]}.`;
    }
    if ((m = /^Are\s+you\s+sure\s+you\s+want\s+to\s+delete\s+(.+?)\?\s*This\s+will\s+remove\s+it\s+from\s+your\s+MCP\s+configuration\.?$/i.exec(s))) {
      return `Tem certeza de que deseja excluir ${m[1]}? Isso o removerá da sua configuração MCP.`;
    }
    if ((m = /^Delete\s+(.+?)\?\s*This\s+removes\s+it\s+from\s+your\s+config\s+directory\.?$/i.exec(s))) {
      return `Excluir ${m[1]}? Isso o removerá do seu diretório de configuração.`;
    }
    if ((m = /^Stream\s+and\s+control\s+(.+?)\s+directly\s+in\s+the\s+side\s+pane\.?$/i.exec(s))) {
      return `Transmita e controle ${m[1]} diretamente no painel lateral.`;
    }
    if ((m = /^Fix\s+with\s+Agent:\s+(.+)$/i.exec(s))) {
      return `Corrigir com o agente: ${m[1]}`;
    }
    if ((m = /^Auth\s+code\s+for\s+(.+)$/i.exec(s))) {
      return `Código de autorização para ${m[1]}`;
    }
    if ((m = /^More\s+actions\s+for\s+(.+)$/i.exec(s))) {
      return `Mais ações para ${m[1]}`;
    }
    if ((m = /^Install\s+(.+)$/i.exec(s))) {
      return `Instalar ${m[1]}`;
    }
    if ((m = /^Open\s+(.+)$/i.exec(s))) {
      return `Abrir ${m[1]}`;
    }
    if ((m = /^Error\s+restarting\s+(.+?):\s*(.*)$/i.exec(s))) {
      return `Erro ao reiniciar ${m[1]}: ${m[2]}`;
    }
    if ((m = /^Error\s+submitting\s+auth\s+code:\s*(.*)$/i.exec(s))) {
      return `Erro ao enviar código de autorização: ${m[1]}`;
    }
    if ((m = /^Error\s+disconnecting\s+MCP\s+server:\s*(.*)$/i.exec(s))) {
      return `Erro ao desconectar servidor MCP: ${m[1]}`;
    }
    if ((m = /^Couldn['’]t\s+load\s+cloud\s+plugins:\s*(.*)$/i.exec(s))) {
      return `Não foi possível carregar plugins na nuvem: ${m[1]}`;
    }
    if ((m = /^Couldn['’]t\s+disconnect\s+(.+?):\s*(.*)$/i.exec(s))) {
      return `Não foi possível desconectar ${m[1]}: ${m[2]}`;
    }
    if ((m = /^(\d+)\s+tools?\s+enabled$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'ferramenta ativada' : 'ferramentas ativadas'}`;
    }
    if ((m = /^(\d+)\s+tools?\s+disabled$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'ferramenta desativada' : 'ferramentas desativadas'}`;
    }
    if ((m = /^(\d+)\s+plugins?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'plugin' : 'plugins'}`;
    }
    if ((m = /^(\d+)\s+skills?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'habilidade' : 'habilidades'}`;
    }
    if ((m = /^(\d+)\s+rules?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'regra' : 'regras'}`;
    }
    if ((m = /^(\d+)\s+agents?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'agente' : 'agentes'}`;
    }
    if ((m = /^(\d+)\s+hooks?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'gancho' : 'ganchos'}`;
    }
    if ((m = /^(\d+)\s+automations?$/i.exec(s))) {
      return `${m[1]} ${m[1] === '1' ? 'automação' : 'automações'}`;
    }
    if ((m = /^UI Extension\s+(\d+)$/i.exec(s))) {
      return `Extensão de interface ${m[1]}`;
    }
    if ((m = /^Automation\s+(\d+)$/i.exec(s))) {
      return `Automação ${m[1]}`;
    }
    if ((m = /^Rule\s+(\d+)$/i.exec(s))) {
      return `Regra ${m[1]}`;
    }
    if ((m = /^Unnamed Skill\s+(\d+)$/i.exec(s))) {
      return `Habilidade sem nome ${m[1]}`;
    }
    if ((m = /^Unnamed Agent\s+(\d+)$/i.exec(s))) {
      return `Agente sem nome ${m[1]}`;
    }
    if ((m = /^(?:Disable|Enable)\s+(.+?)\s+tool\s+for\s+(.+)$/i.exec(s))) {
      const isDisable = /^Disable/i.test(s);
      return `${isDisable ? 'Desativar' : 'Ativar'} ferramenta ${m[1]} para ${m[2]}`;
    }
    if ((m = /^Managed by plugin\s+(.+)$/i.exec(s))) {
      return `Gerenciado pelo plugin ${m[1]}`;
    }
    return null;
  }

function translateString(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    // Function replacers keep "$&", "$1" etc. in translations literal.
    let value = EXACT_MAP[trimmed];
    if (typeof value === 'string') return raw.replace(trimmed, () => value);
    const normalized = trimmed.replace(/\s+/g, ' ');
    value = EXACT_MAP[normalized];
    if (typeof value === 'string') return raw.replace(trimmed, () => value);
    // Dynamic rules are ~380 anchored regexes; long free text never matches them.
    if (normalized.length > MAX_DYNAMIC) return null;
    const dyn = translateDynamic(trimmed) || (normalized !== trimmed && translateDynamic(normalized));
    if (dyn) return raw.replace(trimmed, () => dyn);
    return null;
  }
  const MAX_DYNAMIC = 400;
  const LETTER = /[A-Za-z]/;
  const cache = new Map();
  function translate(value) {
    if (!value || value.length > 24000 || !LETTER.test(value)) return value;
    const hit = cache.get(value);
    if (hit !== undefined) return hit;
    let next = value;
    try { next = translateString(value) || value; } catch (error) { errors++; lastError = String(error?.message || error); }
    if (cache.size >= 20000) cache.clear();
    cache.set(value,next);
    return next;
  }
  // The app reads these attributes back and compares them with English literals.
  const KEEP_ATTR = {'aria-label': new Set(['Cancel'])};
  function translateAttr(attr, value) {
    return KEEP_ATTR[attr]?.has(value?.trim()) ? value : translate(value);
  }
  function visit(root, checked) {
    if (!root.isConnected) return;
    if (root.nodeType === 1 && root.matches('input,textarea,button,[role=button]') && !root.closest('[data-quotable],[data-message-content],[data-testid=user-input-step]')) {
      for (const attr of attributes) if (root.hasAttribute(attr)) {
        const value = root.getAttribute(attr), next = translateAttr(attr,value);
        if (next !== value) root.setAttribute(attr,next);
      }
    }
    // Descendants of an unprotected element only need the full ancestor check
    // when they themselves match an exclusion; this avoids closest() per node.
    const guarded = checked ? (root.nodeType === 1 && root.matches(excluded) && protectedNode(root)) : protectedNode(root);
    if (guarded) {
      // Translate UI tooltips around project/conversation names, preserving names.
      if (root.nodeType === 1 && root.matches('[data-testid=conversation-row-sidebar],[data-testid=project-header],[data-testid=project-selector-item]')) {
        for (const button of root.querySelectorAll('button,[role=button]')) {
          for (const attr of ['title','aria-label']) if (button.hasAttribute(attr)) {
            const value = button.getAttribute(attr), next = translateAttr(attr,value);
            if (next !== value) button.setAttribute(attr,next);
          }
        }
      }
      return;
    }
    if (root.nodeType === 3) {
      if (root.nodeValue.length > 24000) return;
      const next = translate(root.nodeValue);
      if (next !== root.nodeValue) { root.nodeValue = next; translated++; }
      return;
    }
    if (root.nodeType !== 1) return;
    for (const attr of attributes) if (root.hasAttribute(attr)) {
      const value = root.getAttribute(attr), next = translateAttr(attr,value);
      if (value !== next) root.setAttribute(attr,next);
    }
    for (const child of root.childNodes) visit(child, true);
  }
  const options = {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes};
  let observing = false;
  function flush() {
    timer = false;
    if (!alive) return;
    try {
      for (const root of pending) {
        pending.delete(root);
        try { visit(root, false); } catch (error) { errors++; lastError = String(error?.message || error); }
      }
    } finally {
      // Records queued during this flush include app mutations committed in between
      // (React can commit in microtasks). Never drop them: re-handle them. Records caused
      // by our own writes are cheap no-ops on the next pass (already translated, cache hit).
      if (observing) handleRecords(observer.takeRecords());
      else if (alive) { observer.observe(document.documentElement,options); observing = true; }
    }
    if (pending.size && !timer) { timer = true; Promise.resolve().then(flush); }
  }

  function enqueue(node) {
    if (!node || (protectedNode(node) && !(node.nodeType === 1 && node.matches('input,textarea')))) return;
    if (pending.size <= 64) for (const root of pending) {
      if (root === node || root.contains?.(node)) return;
      if (node.contains?.(root)) pending.delete(root);
    }
    pending.add(node);
    if (!timer) { timer = true; Promise.resolve().then(flush); }
  }
  function handleRecords(records) {
    for (const record of records) {
      if (protectedNode(record.target) && !(record.type === 'attributes' && record.target.matches?.('input,textarea,button,[role=button]'))) continue;
      if (record.type === 'childList') for (const node of record.addedNodes) enqueue(node);
      else enqueue(record.target);
    }
  }
  const observer = new MutationObserver(handleRecords);
  globalThis.__AGNativePTBR = {
    version:VERSION,
    status:()=>({version:VERSION,translated,pending:pending.size,scheduled:!!timer,errors,lastError}),
    destroy(){alive=false;observing=false;observer.disconnect();pending.clear();delete globalThis.__AGNativePTBR;}
  };
  pending.add(document.body || document.documentElement); flush();
})();
