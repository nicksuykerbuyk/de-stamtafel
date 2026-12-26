/** Kleine opmaak in CMS-velden: **vet** en [link](https://…). Al de rest wordt gewone tekst. */
const veilig = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const opmaak = (s: string) =>
  veilig(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);
export const kaal = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export const alineas = (s: string) => s.split(/\n\s*\n/).map((a) => a.trim()).filter(Boolean);
