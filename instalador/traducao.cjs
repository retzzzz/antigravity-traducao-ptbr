'use strict';
/*
 * Tradução PT-BR do Antigravity — instalador independente.
 * Uso (com o Antigravity FECHADO):
 *   Antigravity.exe traducao.cjs instalar|remover|status [pasta-do-antigravity]
 * com ELECTRON_RUN_AS_NODE=1 (os .bat fazem isso). Também roda com Node 18+.
 *
 * O que altera na instalação do Antigravity:
 *   1. resources/app.asar: dist/languageServer.js passa a servir a interface de
 *      resources/web-bundle; menus nativos (Arquivo, Editar...) traduzidos.
 *   2. resources/web-bundle: interface extraída do próprio language_server.exe
 *      instalado + ptbr-start.js (tradutor que roda só no DOM).
 *   3. Antigravity.exe: desliga o fusível de integridade do ASAR (sem isso o
 *      app recusa o app.asar alterado).
 * O original de cada versão fica em %LOCALAPPDATA%\Antigravity-PTBR\<versão>
 * para o "remover" restaurar exatamente os arquivos anteriores.
 */
const fs = (() => { try { return require('original-fs'); } catch { return require('fs'); } })();
const path = require('path'), crypto = require('crypto'), vm = require('vm');
const { inflateRawSync, crc32 } = require('zlib');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const SENTINEL = Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX');
const MARKER = "'--enable_sidecars',";
const MENU_FILES = ['main.js', 'menu.js', 'tray.js', 'updater.js', 'ipcHandlers.js'];
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const say = (...a) => console.log(...a);
class Abort extends Error {}

// ---------- ASAR (formato do Electron: pickle de tamanho + pickle do cabeçalho JSON + dados) ----------
function readAsar(file) {
  const buf = fs.readFileSync(file);
  const headerSize = buf.readUInt32LE(4);
  const strLen = buf.readUInt32LE(12);
  const header = JSON.parse(buf.subarray(16, 16 + strLen).toString('utf8'));
  return { buf, header, base: 8 + headerSize };
}
function walk(node, prefix, out) {
  for (const [name, entry] of Object.entries(node.files || {})) {
    const p = prefix ? prefix + '/' + name : name;
    if (entry.files) walk(entry, p, out);
    else out.push([p, entry]);
  }
  return out;
}
function entryOf(asar, p) {
  let node = asar.header;
  for (const part of p.split('/')) { node = node.files?.[part]; if (!node) return null; }
  return node;
}
function readEntry(asar, p) {
  const e = entryOf(asar, p);
  if (!e || e.unpacked || e.link || e.offset === undefined) throw new Abort('Arquivo não encontrado no app.asar: ' + p);
  const start = asar.base + Number(e.offset);
  return asar.buf.subarray(start, start + e.size);
}
function integrity(data) {
  const blockSize = 4 * 1024 * 1024, blocks = [];
  for (let i = 0; i < data.length; i += blockSize) blocks.push(sha(data.subarray(i, i + blockSize)));
  if (!blocks.length) blocks.push(sha(Buffer.alloc(0)));
  return { algorithm: 'SHA256', hash: sha(data), blockSize, blocks };
}
function writeAsar(asar, replacements) {
  const files = walk(asar.header, '', []).filter(([, e]) => !e.unpacked && !e.link && e.offset !== undefined)
    .sort((a, b) => Number(a[1].offset) - Number(b[1].offset));
  const chunks = []; let offset = 0;
  for (const [p, e] of files) {
    const data = replacements.has(p) ? replacements.get(p) : asar.buf.subarray(asar.base + Number(e.offset), asar.base + Number(e.offset) + e.size);
    if (replacements.has(p)) { e.size = data.length; if (e.integrity) e.integrity = integrity(data); }
    e.offset = String(offset); offset += data.length; chunks.push(data);
  }
  const json = Buffer.from(JSON.stringify(asar.header), 'utf8');
  const payload = (4 + json.length + 3) & ~3;
  const head = Buffer.alloc(4 + payload); head.writeUInt32LE(payload, 0); head.writeUInt32LE(json.length, 4); json.copy(head, 8);
  const size = Buffer.alloc(8); size.writeUInt32LE(4, 0); size.writeUInt32LE(head.length, 4);
  return Buffer.concat([size, head, ...chunks]);
}
function parseAsarBuffer(buf) {
  return { buf, header: JSON.parse(buf.subarray(16, 16 + buf.readUInt32LE(12)).toString('utf8')), base: 8 + buf.readUInt32LE(4) };
}

// ---------- Interface web embutida no language_server.exe (ZIP anexado) ----------
function extractWeb(binary, destination) {
  const bytes = fs.readFileSync(binary), signature = Buffer.from([80, 75, 5, 6]);
  let files;
  for (let end = 0; (end = bytes.indexOf(signature, end)) !== -1; end += 4) {
    if (end + 22 > bytes.length) continue;
    const start = end - bytes.readUInt32LE(end + 12) - bytes.readUInt32LE(end + 16);
    if (start < 0 || bytes.readUInt32LE(start) !== 0x04034b50) continue;
    let pos = start + bytes.readUInt32LE(end + 16); const entries = [];
    for (let n = 0; n < bytes.readUInt16LE(end + 10); n++) {
      if (pos + 46 > end || bytes.readUInt32LE(pos) !== 0x02014b50) throw new Abort('Diretório da interface inválido.');
      const nameSize = bytes.readUInt16LE(pos + 28), extra = bytes.readUInt16LE(pos + 30), comment = bytes.readUInt16LE(pos + 32);
      entries.push({ name: bytes.subarray(pos + 46, pos + 46 + nameSize).toString('utf8'), pos });
      pos += 46 + nameSize + extra + comment;
    }
    if (!entries.some(e => e.name === 'main.js') || !entries.some(e => e.name === 'index.html')) continue;
    if (files) throw new Abort('Mais de uma interface encontrada no language_server.exe.');
    files = new Map(); let total = 0;
    for (const { name, pos } of entries) {
      if (name.endsWith('/')) continue;
      if (!name || name.includes('\\') || name.includes(':') || name.startsWith('/') || name.split('/').some(s => !s || s === '.' || s === '..') || files.has(name))
        throw new Abort('Caminho inválido na interface: ' + name);
      const size = bytes.readUInt32LE(pos + 24), packed = bytes.readUInt32LE(pos + 20), local = start + bytes.readUInt32LE(pos + 42), method = bytes.readUInt16LE(pos + 10);
      if ((bytes.readUInt16LE(pos + 8) & 1) || size > 50 * 1024 * 1024 || (total += size) > 150 * 1024 * 1024 || local < start || bytes.readUInt32LE(local) !== 0x04034b50)
        throw new Abort('Arquivo da interface fora dos limites.');
      const offset = local + 30 + bytes.readUInt16LE(local + 26) + bytes.readUInt16LE(local + 28);
      const data = method === 8 ? inflateRawSync(bytes.subarray(offset, offset + packed), { maxOutputLength: 50 * 1024 * 1024 }) : method === 0 ? bytes.subarray(offset, offset + packed) : null;
      if (!data || data.length !== size || crc32(data) !== bytes.readUInt32LE(pos + 16)) throw new Abort('Integridade da interface inválida: ' + name);
      files.set(name, data);
    }
  }
  if (!files || files.size < 50) throw new Abort('Interface do Antigravity não reconhecida nesta versão.');
  const root = path.resolve(destination);
  for (const [name, data] of files) {
    const target = path.resolve(root, name);
    if (!target.startsWith(root + path.sep)) throw new Abort('Destino inválido.');
    fs.mkdirSync(path.dirname(target), { recursive: true }); fs.writeFileSync(target, data);
  }
  return files.size;
}

// ---------- Tradução ----------
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'traducao', 'ptbr-catalog.json'), 'utf8'));
const runtime = fs.readFileSync(path.join(ROOT, 'traducao', 'ptbr-ui.js'), 'utf8');
// Textos que o código compara (ex.: label === 'Edit') nunca são traduzidos: traduzir quebraria a lógica.
function comparedLiterals(codes) {
  const out = new Set(), re = /(?:===?|!==?)\s*(["'])((?:\\.|(?!\1)[^\\\r\n])*)\1|(["'])((?:\\.|(?!\3)[^\\\r\n])*)\3\s*(?:===?|!==?)|case\s+(["'])((?:\\.|(?!\5)[^\\\r\n])*)\5/g;
  for (const code of codes) for (const m of code.matchAll(re)) out.add(m[2] ?? m[4] ?? m[6]);
  return out;
}
function translateMenus(code, keep = new Set()) {
  // Só valores de propriedades de menu/diálogo; a interface web nunca é reescrita.
  let count = 0;
  const out = code.replace(/\b(label|title|body|message|detail)(\s*:\s*)(["'])((?:\\.|(?!\3)[^\\\r\n])*)\3/g, (all, key, sep, quote, raw) => {
    let text;
    try { text = JSON.parse('"' + (quote === "'" ? raw.replace(/\\'/g, "'").replace(/"/g, '\\"') : raw) + '"'); } catch { return all; }
    const value = Object.prototype.hasOwnProperty.call(catalog, text) ? catalog[text] : null;
    if (typeof value !== 'string' || value === text || keep.has(text)) return all;
    count++; return key + sep + JSON.stringify(value);
  });
  new vm.Script(out);
  return { code: out, count };
}

// ---------- Executável ----------
function fusePosition(exe) {
  const i = exe.indexOf(SENTINEL);
  if (i < 0 || exe.indexOf(SENTINEL, i + 1) !== -1 || exe[i + SENTINEL.length] !== 1) throw new Abort('Formato do Antigravity.exe não reconhecido.');
  const pos = i + SENTINEL.length + 2 + 4; // EnableEmbeddedAsarIntegrityValidation
  if (![48, 49].includes(exe[pos])) throw new Abort('Fusível de integridade não reconhecido.');
  return pos;
}

// ---------- Ambiente ----------
function appRunning(appDir) {
  try {
    const exe = path.join(appDir, 'Antigravity.exe').toLowerCase();
    const out = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command',
      "Get-CimInstance Win32_Process -Filter \"Name='Antigravity.exe' OR Name='language_server.exe'\" | ForEach-Object { \"$($_.ProcessId)|$($_.ExecutablePath)|$($_.CommandLine)\" }"],
      { encoding: 'utf8', windowsHide: true, env: { ...process.env, PSModulePath: '' } });
    return out.split(/\r?\n/).filter(Boolean).some(line => {
      const [pid, file = '', cmd = ''] = line.split('|');
      if (Number(pid) === process.pid) return false;
      if (/traducao\.cjs|\.cjs"?\s*$|\.cjs"?\s+-/i.test(cmd)) return false; // processos Node auxiliares (inclusive este)
      return file.toLowerCase() === exe || file.toLowerCase().startsWith(path.join(appDir, 'resources').toLowerCase());
    });
  } catch { return false; }
}
function replaceFile(file, data) {
  const tmp = file + '.ptbr-' + process.pid;
  fs.writeFileSync(tmp, data);
  try { fs.renameSync(tmp, file); } finally { fs.rmSync(tmp, { force: true }); }
}
// O instalador roda dentro do próprio Antigravity.exe, que fica travado para escrita.
// O Windows permite renomear um executável em uso: o antigo vira .ptbr-antigo e o .bat
// o apaga depois que este processo termina.
function replaceExe(file, data) {
  const old = file + '.ptbr-antigo';
  try { fs.rmSync(old, { force: true }); } catch {}
  if (fs.existsSync(old)) throw new Abort('Arquivo antigo em uso: ' + old + '. Rode de novo.');
  fs.renameSync(file, old);
  try { fs.writeFileSync(file, data); }
  catch (error) { try { fs.rmSync(file, { force: true }); fs.renameSync(old, file); } catch {} throw error; }
  try { fs.rmSync(old, { force: true }); } catch {} // só consegue se não for o executável em uso
}
function cleanupOldExe(exeFile) { try { fs.rmSync(exeFile + '.ptbr-antigo', { force: true }); } catch {} }
function versionOf(asar) { return JSON.parse(readEntry(asar, 'package.json').toString('utf8')).version; }
function isPatched(asar) { return readEntry(asar, 'dist/languageServer.js').toString('utf8').includes('web_bundle_path'); }

function paths(appDir) {
  const res = path.join(appDir, 'resources');
  return { exe: path.join(appDir, 'Antigravity.exe'), asar: path.join(res, 'app.asar'), web: path.join(res, 'web-bundle'), ls: path.join(res, 'bin', 'language_server.exe') };
}
function stateDir(version) {
  return path.join(process.env.LOCALAPPDATA || path.join(require('os').homedir(), 'AppData', 'Local'), 'Antigravity-PTBR', version);
}

function install(appDir) {
  const p = paths(appDir);
  for (const f of [p.exe, p.asar, p.ls]) if (!fs.existsSync(f)) throw new Abort('Antigravity não encontrado em ' + appDir);
  cleanupOldExe(p.exe);
  if (appRunning(appDir)) throw new Abort('Feche o Antigravity (inclusive na bandeja do Windows) e rode de novo.');
  const current = readAsar(p.asar);
  const version = versionOf(current), state = stateDir(version);
  const savedAsar = path.join(state, 'app.asar'), savedState = path.join(state, 'estado.json');
  let originalFile = p.asar;
  if (isPatched(current)) {
    if (!fs.existsSync(savedAsar)) throw new Abort('O app.asar já foi alterado por outra ferramenta e não há original guardado desta versão. Reinstale o Antigravity oficial e rode de novo.');
    originalFile = savedAsar;
  }
  const original = readAsar(originalFile);
  if (versionOf(original) !== version || isPatched(original)) throw new Abort('Original guardado não corresponde a esta versão.');
  // 1. app.asar
  const ls = readEntry(original, 'dist/languageServer.js').toString('utf8');
  if (ls.split(MARKER).length !== 2) throw new Abort('Esta versão do Antigravity mudou o carregador da interface; a tradução ainda não é compatível. Nada foi alterado.');
  const patchedLs = ls.replace(MARKER, MARKER + "\n            '--web_bundle_path=' + path_1.default.join(process.resourcesPath, 'web-bundle'),");
  new vm.Script(patchedLs);
  const replacements = new Map([['dist/languageServer.js', Buffer.from(patchedLs, 'utf8')]]);
  let menus = 0;
  const menuSources = MENU_FILES.map(n => 'dist/' + n).filter(rel => entryOf(original, rel)).map(rel => [rel, readEntry(original, rel).toString('utf8')]);
  const keep = comparedLiterals(menuSources.map(([, code]) => code));
  for (const [rel, code] of menuSources) {
    const r = translateMenus(code, keep);
    if (r.count) { replacements.set(rel, Buffer.from(r.code, 'utf8')); menus += r.count; }
  }
  const originalBytes = original.buf;
  const newAsar = writeAsar(readAsar(originalFile), replacements);
  const check = parseAsarBuffer(newAsar);
  if (!readEntry(check, 'dist/languageServer.js').toString('utf8').includes('web_bundle_path') || versionOf(check) !== version) throw new Abort('Falha ao montar o app.asar.');
  // 2. interface traduzida (montada em pasta temporária ao lado)
  const stage = p.web + '.ptbr-novo';
  fs.rmSync(stage, { recursive: true, force: true });
  const count = extractWeb(p.ls, stage);
  fs.writeFileSync(path.join(stage, 'ptbr-start.js'), 'globalThis.__AGNativePTBRCatalog=JSON.parse(' + JSON.stringify(JSON.stringify(catalog)) + ');\n' + runtime);
  const indexFile = path.join(stage, 'index.html');
  let html = fs.readFileSync(indexFile, 'utf8').replace('<html lang="en">', '<html lang="pt-BR">');
  if (!html.includes('<head>')) throw new Abort('index.html da interface não reconhecido.');
  html = html.replace('<head>', '<head>\n    <script src="./ptbr-start.js"></script>');
  fs.writeFileSync(indexFile, html);
  // 3. executável
  const exe = fs.readFileSync(p.exe), pos = fusePosition(exe), fuseBefore = exe[pos];
  // guarda os originais (finalidade: restaurar no "remover")
  fs.mkdirSync(state, { recursive: true });
  if (!fs.existsSync(savedAsar)) fs.writeFileSync(savedAsar, originalBytes);
  const previous = fs.existsSync(savedState) ? JSON.parse(fs.readFileSync(savedState, 'utf8')) : null;
  fs.writeFileSync(savedState, JSON.stringify({ version, asarSha: sha(originalBytes), fuse: previous?.fuse ?? fuseBefore, installedAt: new Date().toISOString() }, null, 2));
  // aplica (com reversão se algo falhar)
  const oldWeb = p.web + '.ptbr-antigo';
  fs.rmSync(oldWeb, { recursive: true, force: true });
  const hadWeb = fs.existsSync(p.web);
  const asarBefore = fs.readFileSync(p.asar);
  try {
    if (hadWeb) fs.renameSync(p.web, oldWeb);
    fs.renameSync(stage, p.web);
    replaceFile(p.asar, newAsar);
    if (exe[pos] !== 48) { exe[pos] = 48; replaceExe(p.exe, exe); }
  } catch (error) {
    try { replaceFile(p.asar, asarBefore); } catch {}
    if (fs.existsSync(p.web) && !fs.existsSync(stage)) fs.rmSync(p.web, { recursive: true, force: true });
    if (hadWeb && fs.existsSync(oldWeb)) fs.renameSync(oldWeb, p.web);
    throw error;
  } finally { fs.rmSync(oldWeb, { recursive: true, force: true }); fs.rmSync(stage, { recursive: true, force: true }); }
  say(`Tradução instalada no Antigravity ${version}.`);
  say(`Interface: ${count} arquivos, ${Object.keys(catalog).length} textos no catálogo. Menus nativos traduzidos: ${menus}.`);
}

function remove(appDir) {
  const p = paths(appDir);
  if (!fs.existsSync(p.asar)) throw new Abort('Antigravity não encontrado em ' + appDir);
  if (appRunning(appDir)) throw new Abort('Feche o Antigravity (inclusive na bandeja do Windows) e rode de novo.');
  const current = readAsar(p.asar), version = versionOf(current), state = stateDir(version);
  const savedAsar = path.join(state, 'app.asar'), savedState = path.join(state, 'estado.json');
  if (isPatched(current)) {
    if (!fs.existsSync(savedAsar)) throw new Abort('Original desta versão não encontrado. Reinstale o Antigravity oficial para voltar ao inglês.');
    const info = JSON.parse(fs.readFileSync(savedState, 'utf8')), bytes = fs.readFileSync(savedAsar);
    if (sha(bytes) !== info.asarSha) throw new Abort('Original guardado está corrompido. Reinstale o Antigravity oficial.');
    replaceFile(p.asar, bytes);
    const exe = fs.readFileSync(p.exe), pos = fusePosition(exe);
    if (exe[pos] !== info.fuse) { exe[pos] = info.fuse; replaceExe(p.exe, exe); }
  }
  fs.rmSync(p.web, { recursive: true, force: true });
  fs.rmSync(state, { recursive: true, force: true });
  say(`Tradução removida. Antigravity ${version} voltou aos arquivos originais.`);
}

function status(appDir) {
  const p = paths(appDir);
  if (!fs.existsSync(p.asar)) throw new Abort('Antigravity não encontrado em ' + appDir);
  const a = readAsar(p.asar), version = versionOf(a);
  const translated = isPatched(a) && fs.existsSync(path.join(p.web, 'ptbr-start.js'));
  say(`Antigravity ${version}: tradução ${translated ? 'INSTALADA' : 'não instalada'}.`);
  if (isPatched(a) && !translated) say('Atenção: app alterado sem a interface traduzida. Rode Instalar-Traducao.bat.');
}

if (require.main === module) {
  const mode = (process.argv[2] || 'instalar').toLowerCase();
  const appDir = path.resolve(process.argv[3] || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'antigravity'));
  try {
    if (mode === 'instalar') install(appDir);
    else if (mode === 'remover') remove(appDir);
    else if (mode === 'status') status(appDir);
    else throw new Abort('Use: instalar, remover ou status.');
  } catch (error) {
    console.error(error instanceof Abort ? error.message : 'Erro inesperado: ' + (error.stack || error));
    process.exitCode = 1;
  }
}
module.exports = { readAsar, writeAsar, readEntry, extractWeb, translateMenus, comparedLiterals, fusePosition, install, remove, status };
