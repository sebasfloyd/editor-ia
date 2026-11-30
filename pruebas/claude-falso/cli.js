#!/usr/bin/env node
// Responde como `claude -p ... --output-format stream-json` y anota los argumentos que recibió, para comprobar que la
// consigna llega entera (con saltos de línea, comillas, % y &) a través del atajo claude.cmd que deja npm.
const fs = require('node:fs');
const args = process.argv.slice(2);
if (args[0] === '--version') {
  console.log('0.0.0 (claude falso)');
  process.exit(0);
}
if (process.env.CLAUDE_FALSO_ARGV) fs.writeFileSync(process.env.CLAUDE_FALSO_ARGV, JSON.stringify({ args, cwd: process.cwd(), proyecto: process.env.EDITOR_PROYECTO }));
const linea = (o) => process.stdout.write(JSON.stringify(o) + '\n');
linea({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'mcp__editor__estado' }] } });
linea({ type: 'assistant', message: { content: [{ type: 'text', text: 'Listo, respuesta fija del claude falso.' }] } });
linea({ type: 'result', subtype: 'success', is_error: false, result: 'Listo, respuesta fija del claude falso.', total_cost_usd: 0 });
