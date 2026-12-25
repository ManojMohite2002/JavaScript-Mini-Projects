import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';

const root = resolve('.');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json'};
createServer(async (req,res) => {
  try {
    const path = new URL(req.url,'http://localhost').pathname;
    if (!/^\/(index\.html|assets\/|projects\/|$)/.test(path)) throw Error();
    const file = resolve(root, '.' + path + (path.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'});
    res.end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(4173,'127.0.0.1',()=>console.log('Open http://127.0.0.1:4173'));
