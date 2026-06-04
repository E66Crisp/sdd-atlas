#!/usr/bin/env node
/**
 * SDD structural validator — zero runtime dependencies.
 * Usage: node check-sdd.js [--root DIR] [--atlas REL_PATH]
 */
import fs from 'fs';
import path from 'path';
const fails = [];
const warns = [];
const passes = [];
function fail(category, message) {
    fails.push({ category, message });
}
function warn(category, message) {
    warns.push({ category, message });
}
function pass(message) {
    passes.push(message);
}
function parseArgs(argv) {
    let root = process.cwd();
    let atlas = 'docs/atlas';
    for (let i = 2; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--help' || arg === '-h') {
            console.log(`Usage: node check-sdd.js [--root DIR] [--atlas REL_PATH]

  --root    Repository root (default: cwd)
  --atlas   Atlas directory relative to root (default: docs/atlas)

Exit code: 0 if no fail, 1 if any fail`);
            process.exit(0);
        }
        if (arg === '--root' && argv[i + 1]) {
            root = argv[++i];
            continue;
        }
        if (arg === '--atlas' && argv[i + 1]) {
            atlas = argv[++i];
            continue;
        }
    }
    return { root: path.resolve(root), atlasRel: atlas.replace(/\\/g, '/') };
}
function existsFile(p) {
    try {
        return fs.statSync(p).isFile();
    }
    catch {
        return false;
    }
}
function existsDir(p) {
    try {
        return fs.statSync(p).isDirectory();
    }
    catch {
        return false;
    }
}
function readText(p) {
    try {
        return fs.readFileSync(p, 'utf8');
    }
    catch {
        return null;
    }
}
function extractMarkdownLinks(content) {
    const links = [];
    const re = /\[([^\]]*)\]\(([^)]+)\)/g;
    let m;
    while ((m = re.exec(content)) !== null) {
        links.push(m[2].trim());
    }
    return links;
}
function resolveLink(fromFile, link) {
    if (!link || /^https?:\/\//i.test(link) || /^mailto:/i.test(link))
        return null;
    const target = link.split('#')[0].trim();
    if (!target)
        return null;
    return path.normalize(path.join(path.dirname(fromFile), target));
}
function sectionBody(content, heading) {
    const lines = content.split('\n');
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
        if (/^##\s+/.test(lines[i]) && lines[i].replace(/^##\s+/, '').trim().toLowerCase() === heading.toLowerCase()) {
            start = i + 1;
            break;
        }
    }
    if (start < 0)
        return '';
    const out = [];
    for (let i = start; i < lines.length; i++) {
        if (/^##\s+/.test(lines[i]))
            break;
        out.push(lines[i]);
    }
    return out.join('\n');
}
function listRecursive(dir, filterFn) {
    const out = [];
    if (!existsDir(dir))
        return out;
    for (const name of fs.readdirSync(dir)) {
        const full = path.join(dir, name);
        const st = fs.statSync(full);
        if (st.isDirectory()) {
            if (name === 'node_modules' || name === '.git')
                continue;
            out.push(...listRecursive(full, filterFn));
        }
        else if (filterFn(full)) {
            out.push(full);
        }
    }
    return out;
}
function rel(fromRoot, abs) {
    return path.relative(fromRoot, abs).replace(/\\/g, '/');
}
function parseConfigDirectories(configPath) {
    const text = readText(configPath);
    if (!text)
        return {};
    const dirs = {};
    let inBlock = false;
    for (const line of text.split('\n')) {
        if (/^directories:\s*$/.test(line)) {
            inBlock = true;
            continue;
        }
        if (inBlock) {
            if (/^\S/.test(line) && !/^\s/.test(line))
                break;
            const m = line.match(/^\s+(\w+):\s*(.+?)\s*$/);
            if (m) {
                const val = m[2].replace(/\s+#.*$/, '').trim().replace(/^["']|["']$/g, '');
                dirs[m[1]] = val;
            }
        }
    }
    return dirs;
}
function isArchivePath(sddRoot, absPath) {
    return rel(sddRoot, absPath).startsWith('changes/archive/');
}
function collectReachable(sddRoot, entryFiles) {
    const reachable = new Set();
    const queue = [];
    for (const f of entryFiles) {
        if (existsFile(f)) {
            reachable.add(path.normalize(f));
            queue.push(f);
        }
    }
    while (queue.length) {
        const current = queue.pop();
        if (!current)
            continue;
        const text = readText(current);
        if (!text)
            continue;
        for (const link of extractMarkdownLinks(text)) {
            const resolved = resolveLink(current, link);
            if (!resolved)
                continue;
            let target = resolved;
            if (existsDir(target)) {
                const md = path.join(target, 'index.md');
                if (existsFile(md))
                    target = md;
                else
                    continue;
            }
            if (!existsFile(target))
                continue;
            const norm = path.normalize(target);
            if (reachable.has(norm))
                continue;
            reachable.add(norm);
            if (target.endsWith('.md'))
                queue.push(target);
        }
    }
    return reachable;
}
function checkSkeleton(sddRoot) {
    const required = [
        'index.md',
        'config.yaml',
        'architecture/tech-stack.md',
        'architecture/directory-map.md',
        'rules/index.md',
        'components/index.md',
        'domains/index.md',
        'changes/README.md',
    ];
    let ok = true;
    for (const r of required) {
        const p = path.join(sddRoot, r);
        if (!existsFile(p)) {
            fail('骨架', `缺少 ${rel(sddRoot, p)}`);
            ok = false;
        }
    }
    if (ok)
        pass('骨架文件齐全');
}
function checkIndexReferences(sddRoot) {
    const indexPath = path.join(sddRoot, 'index.md');
    const text = readText(indexPath);
    if (!text) {
        fail('入口链接', 'index.md 不可读');
        return;
    }
    const body = sectionBody(text, 'References') || text;
    let ok = true;
    for (const link of extractMarkdownLinks(body)) {
        const resolved = resolveLink(indexPath, link);
        if (!resolved)
            continue;
        if (!existsFile(resolved)) {
            fail('入口链接', `index.md → ${link} 不存在`);
            ok = false;
        }
    }
    if (ok)
        pass('index.md References 可达');
}
function checkOrphans(sddRoot) {
    const entries = [
        path.join(sddRoot, 'index.md'),
        path.join(sddRoot, 'domains/index.md'),
        path.join(sddRoot, 'changes/README.md'),
    ];
    for (const d of fs.readdirSync(path.join(sddRoot, 'domains'), { withFileTypes: true })) {
        if (d.isDirectory()) {
            entries.push(path.join(sddRoot, 'domains', d.name, 'index.md'));
        }
    }
    const reachable = collectReachable(sddRoot, entries.filter(existsFile));
    const allMd = listRecursive(sddRoot, (p) => p.endsWith('.md'));
    const allHtml = listRecursive(sddRoot, (p) => p.endsWith('.html'));
    let orphanCount = 0;
    for (const f of [...allMd, ...allHtml]) {
        if (isArchivePath(sddRoot, f))
            continue;
        if (!reachable.has(path.normalize(f))) {
            fail('孤立文档', `${rel(sddRoot, f)} 未从 index 链可达`);
            orphanCount++;
        }
    }
    if (orphanCount === 0)
        pass('无孤立文档（archive 除外）');
}
function checkDomains(sddRoot) {
    const domainsIndex = path.join(sddRoot, 'domains/index.md');
    const text = readText(domainsIndex);
    if (!text) {
        fail('domains', 'domains/index.md 不可读');
        return;
    }
    const currentBody = sectionBody(text, 'Current domains');
    const plannedBody = sectionBody(text, 'Planned domains');
    const indexText = `${currentBody}\n${plannedBody}`;
    for (const link of extractMarkdownLinks(currentBody)) {
        const resolved = resolveLink(domainsIndex, link);
        if (!resolved)
            continue;
        if (!existsFile(resolved) && !existsDir(resolved)) {
            fail('domains', `Current domains → ${link} 不存在`);
        }
    }
    const domainsDir = path.join(sddRoot, 'domains');
    for (const ent of fs.readdirSync(domainsDir, { withFileTypes: true })) {
        if (!ent.isDirectory())
            continue;
        const domainPath = path.join(domainsDir, ent.name);
        const domainIndex = path.join(domainPath, 'index.md');
        const hasContent = fs.readdirSync(domainPath).some((n) => n !== 'index.md' || existsFile(domainIndex));
        if (!hasContent && !existsFile(domainIndex))
            continue;
        const mentioned = indexText.includes(ent.name) || extractMarkdownLinks(indexText).some((l) => l.includes(ent.name));
        if (!mentioned && existsFile(domainIndex)) {
            warn('domains', `domains/${ent.name}/ 未在 domains/index.md 的 Current/Planned 中提及`);
        }
        if (!existsFile(domainIndex))
            continue;
        const diText = readText(domainIndex);
        if (!diText)
            continue;
        for (const heading of ['Pages', 'Changelog', 'Decisions', 'Prototypes']) {
            const body = sectionBody(diText, heading);
            for (const link of extractMarkdownLinks(body)) {
                const resolved = resolveLink(domainIndex, link);
                if (!resolved)
                    continue;
                if (!existsFile(resolved) && !existsDir(resolved)) {
                    fail('domains', `domains/${ent.name}/index.md → ${link} 不存在`);
                }
            }
        }
    }
    pass('domains 索引已检查');
}
function checkChanges(sddRoot) {
    const readme = path.join(sddRoot, 'changes/README.md');
    const text = readText(readme);
    if (!text) {
        fail('changes', 'changes/README.md 不可读');
        return;
    }
    const activeBody = sectionBody(text, 'Active changes') || sectionBody(text, 'Active Changes');
    for (const link of extractMarkdownLinks(activeBody)) {
        const resolved = resolveLink(readme, link);
        if (!resolved || !existsFile(resolved)) {
            fail('changes', `Active changes → ${link} 不存在`);
            continue;
        }
        const changeDir = path.dirname(resolved);
        const relDir = rel(sddRoot, changeDir);
        if (relDir.startsWith('changes/archive'))
            continue;
        if (!existsFile(path.join(changeDir, 'proposal.md'))) {
            fail('changes', `${relDir} 缺少 proposal.md`);
        }
        if (!existsFile(path.join(changeDir, 'tasks.md'))) {
            fail('changes', `${relDir} 缺少 tasks.md`);
        }
    }
    pass('changes Active 已检查');
}
function checkIndexFiles(sddRoot, relPath, label) {
    const indexPath = path.join(sddRoot, relPath);
    const text = readText(indexPath);
    if (!text) {
        fail(label, `${relPath} 不可读`);
        return;
    }
    for (const link of extractMarkdownLinks(text)) {
        const resolved = resolveLink(indexPath, link);
        if (!resolved)
            continue;
        if (!existsFile(resolved)) {
            fail(label, `${relPath} → ${link} 不存在`);
        }
    }
}
function checkAllMarkdownLinks(sddRoot) {
    const mdFiles = listRecursive(sddRoot, (p) => p.endsWith('.md'));
    let broken = 0;
    for (const file of mdFiles) {
        const text = readText(file);
        if (!text)
            continue;
        for (const link of extractMarkdownLinks(text)) {
            const resolved = resolveLink(file, link);
            if (!resolved)
                continue;
            if (!existsFile(resolved)) {
                fail('Markdown 链接', `${rel(sddRoot, file)} → ${link}`);
                broken++;
            }
        }
    }
    if (broken === 0)
        pass('Markdown 相对链接可达');
}
function checkConfigDirectories(repoRoot, sddRoot) {
    const configPath = path.join(sddRoot, 'config.yaml');
    const dirs = parseConfigDirectories(configPath);
    if (Object.keys(dirs).length === 0) {
        warn('config', 'config.yaml 未解析到 directories');
        return;
    }
    let warnCount = 0;
    for (const [key, value] of Object.entries(dirs)) {
        if (key === 'atlas')
            continue;
        const target = path.resolve(repoRoot, value);
        if (!existsDir(target) && !existsFile(target)) {
            warn('config', `directories.${key}: ${value} 在仓库中不存在`);
            warnCount++;
        }
    }
    if (warnCount === 0)
        pass('config.yaml directories 路径存在');
}
function printReport(atlasRel) {
    console.log('# SDD 结构校验报告\n');
    console.log(`**Atlas 路径:** \`${atlasRel}\``);
    console.log('**范围:** 仅结构；未校验业务内容与源码一致性\n');
    console.log('## 摘要');
    console.log(`- pass: ${passes.length} | fail: ${fails.length} | warn: ${warns.length}\n`);
    if (fails.length) {
        console.log('## fail（须修复）');
        for (const f of fails) {
            console.log(`- [${f.category}] ${f.message}`);
        }
        console.log('');
    }
    if (warns.length) {
        console.log('## warn（可选）');
        for (const w of warns) {
            console.log(`- [${w.category}] ${w.message}`);
        }
        console.log('');
    }
    if (passes.length) {
        console.log('## pass');
        console.log('- ' + passes.join('\n- '));
        console.log('');
    }
}
function main() {
    const { root, atlasRel } = parseArgs(process.argv);
    const atlasRoot = path.join(root, atlasRel);
    if (!existsDir(atlasRoot)) {
        console.error(`Atlas 目录不存在: ${atlasRoot}`);
        console.error('请先运行 sdd-init 或检查 --root / --atlas 参数。');
        process.exit(1);
    }
    checkSkeleton(atlasRoot);
    checkIndexReferences(atlasRoot);
    checkOrphans(atlasRoot);
    checkDomains(atlasRoot);
    checkChanges(atlasRoot);
    checkIndexFiles(atlasRoot, 'rules/index.md', 'rules');
    checkIndexFiles(atlasRoot, 'components/index.md', 'components');
    checkAllMarkdownLinks(atlasRoot);
    checkConfigDirectories(root, atlasRoot);
    printReport(atlasRel);
    process.exit(fails.length > 0 ? 1 : 0);
}
main();
