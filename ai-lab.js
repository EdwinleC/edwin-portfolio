(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const presets = {
    release: ['a product communications editor', 'customer-facing release notes', 'Write 3–5 bullets grouped by what changed and why it matters.', 'Keep the language clear. Don’t invent dates, metrics, or guarantees.'],
    review: ['a constructive software reviewer', 'a pull request review', 'List blockers first, then suggestions and missing tests.', 'Separate observed issues from assumptions. Anchor claims to the code.'],
    learning: ['a practical technical mentor', 'a hands-on learning plan', 'Give three short steps, one practice exercise, and a way to check progress.', 'Ask about skill level and time available if they are missing.'],
  };
  const samples = {
    incident: 'Urgent: checkout is down in production. Customers can’t place orders.',
    feedback: 'Feature request: could we add dark mode? The current interface is bright at night.',
    collab: 'Would you like to collaborate on a portfolio site? Could we schedule a quick call?',
  };
  const rules = [
    {label:'Incident', cues:/\b(urgent|outage|production|down|breach)\b/gi, next:'Verify the impact with the owner, then route to the on-call team.'},
    {label:'Feature feedback', cues:/\b(feature request|suggestion|dark mode|improve)\b/gi, next:'Capture the user’s goal and route it for product review.'},
    {label:'Collaboration', cues:/\b(collaborate|partnership|schedule|quick call)\b/gi, next:'Ask for the scope and timing before committing.'},
  ];
  const promptOut = $('prompt-output');
  let generated = '';
  $('prompt-build').addEventListener('click', () => {
    const brief = $('prompt-brief').value.trim();
    if (!brief) { $('prompt-status').textContent = 'Enter a brief first.'; $('prompt-brief').focus(); return; }
    const [role, goal, output, boundary] = presets[$('prompt-task').value];
    generated = 'ROLE: Act as ' + role + '.\nGOAL: Produce ' + goal + '.\n\nBRIEF\n' + brief + '\n\nOUTPUT\n' + output + '\n\nGUARDRAILS\n' + boundary + ' Flag missing facts separately and leave the final decision to the reviewer.';
    promptOut.textContent = generated;
    promptOut.scrollTop = 0;
    $('prompt-copy').disabled = false;
    $('prompt-status').textContent = 'Prompt ready to review and copy.';
  });
  $('prompt-copy').addEventListener('click', async () => {
    if (!generated) return;
    try { await navigator.clipboard.writeText(generated); $('prompt-status').textContent = 'Copied to clipboard.'; }
    catch { promptOut.focus(); const range = document.createRange(); range.selectNodeContents(promptOut); const sel = window.getSelection(); if (sel) { sel.removeAllRanges(); sel.addRange(range); } $('prompt-status').textContent = 'Prompt selected. Use your device’s copy shortcut.'; }
  });
  $('triage-sample').addEventListener('change', () => {
    $('triage-message').value = samples[$('triage-sample').value];
    $('triage-output').textContent = 'Run the simulation to see a suggested route.';
  });
  $('triage-run').addEventListener('click', () => {
    const message = $('triage-message').value.trim(), output = $('triage-output');
    if (!message) { output.textContent = 'Enter a message first.'; $('triage-message').focus(); return; }
    const candidates = rules.map(rule => ({...rule, hits:[...new Set((message.match(rule.cues) || []).map(x => x.toLowerCase()))]})).filter(x => x.hits.length).sort((a,b) => b.hits.length-a.hits.length);
    const top = candidates[0], tied = top && candidates[1]?.hits.length === top.hits.length;
    const add = (name, value) => { const p = document.createElement('p'), label = document.createElement('strong'); label.textContent = name + ': '; p.append(label, value); output.append(p); };
    output.replaceChildren();
    add('Suggested route', top && !tied ? top.label : 'Human review');
    add('Why', tied ? 'Multiple routes matched equally: ' + candidates.filter(x => x.hits.length === top.hits.length).map(x => x.label).join(', ') + '.' : top ? 'Matched cues: ' + top.hits.join(', ') + '.' : 'No strong cues matched these rules.');
    add('Next step', top && !tied ? top.next : 'Read the original and clarify what action the sender wants.');
  });
})();
