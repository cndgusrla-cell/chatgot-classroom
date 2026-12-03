import fs from 'node:fs';
const origin=process.env.CHATGOT_API_ORIGIN||'https://chatgot-classroom-2026.rubycroft16.chatgpt.site';
if(!/^https:\/\/[^/]+$/.test(origin))throw Error('CHATGOT_API_ORIGIN must be an HTTPS origin.');
fs.mkdirSync('docs',{recursive:true});fs.cpSync('web','docs',{recursive:true});const html=fs.readFileSync('web/index.html','utf8').replace('<script type="module"',`<script>window.CHATGOT_API_ORIGIN=${JSON.stringify(origin)};</script><script type="module"`);fs.writeFileSync('docs/index.html',html);fs.writeFileSync('docs/.nojekyll','');console.log('GitHub Pages frontend built. Student data remains on the authenticated backend.');
