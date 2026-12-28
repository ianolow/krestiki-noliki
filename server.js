const fs = require('fs');
const path = require('path');
const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 8080;
const LB_FILE = path.join(__dirname, 'leaderboard.json');
const COUNTER_FILE = path.join(__dirname, 'namecounter.json');
const MAX_DIFF = 300;                 // |expA − expB| ≤ 300 — честный подбор
const LB_CAP = 200;

function loadJSON(file, fallback){
    try{ return JSON.parse(fs.readFileSync(file, 'utf8')); }catch(e){ return fallback; }
}
function saveJSON(file, v){ try{ fs.writeFileSync(file, JSON.stringify(v, null, 2)); }catch(e){} }

let leaderboard = loadJSON(LB_FILE, []);
let nameCounter = loadJSON(COUNTER_FILE, { n: 0 });
const queue = [];                     // { ws, exp, name, t }
const rooms = new Map();              // roomId -> { id, a:ws, b:ws }

function nextName(){ nameCounter.n += 1; saveJSON(COUNTER_FILE, nameCounter); return 'User ' + nameCounter.n; }

function lbUpsert(name, exp, avatar){
    const i = leaderboard.findIndex(e => e.name === name);
    const entry = { name, exp, avatar: avatar || '✕' };
    if(i >= 0){ if(exp > leaderboard[i].exp) leaderboard[i] = entry; }
    else leaderboard.push(entry);
    leaderboard.sort((x,y)=> y.exp - x.exp);
    if(leaderboard.length > LB_CAP) leaderboard.length = LB_CAP;
    saveJSON(LB_FILE, leaderboard);
}
function lbTop(n){ return leaderboard.slice(0, n); }

function rmFromQueue(ws){ const i = queue.findIndex(q=>q.ws===ws); if(i>=0) queue.splice(i,1); }
function partnerFor(exp, ws){
    let best=null, bestD=Infinity;
    for(const q of queue){
        if(q.ws===ws) continue;
        const d = Math.abs(q.exp - exp);
        if(d <= MAX_DIFF && d < bestD){ bestD=d; best=q; }
    }
    return best;
}
function makeRoom(a, b){ const id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2,6); rooms.set(id, { id, a, b }); a.roomId=id; b.roomId=id; return id; }
function otherInRoom(roomId, ws){ const r = rooms.get(roomId); if(!r) return null; return r.a===ws ? r.b : r.a; }

const server = http.createServer((req,res)=>{ res.writeHead(200,{'content-type':'text/plain; charset=utf-8'}); res.end('TicTacToe WS server. WS endpoint: ws://host:'+PORT+'\n'); });
const wss = new WebSocket.Server({ server });

wss.on('connection', ws=>{
    ws.on('message', (raw)=>{
        let m; try{ m = JSON.parse(raw); }catch(e){ return; }
        switch(m.type){
            case 'getName': { ws.send(JSON.stringify({ type:'name', name: nextName() })); break; }
            case 'join': {
                rmFromQueue(ws);
                const p = partnerFor(m.exp||0, ws);
                if(p){ rmFromQueue(p.ws); const id = makeRoom(ws, p.ws); p.ws.send(JSON.stringify({ type:'room', room:id, symbol:'X', oppName: m.name||'User' })); ws.send(JSON.stringify({ type:'room', room:id, symbol:'O', oppName: p.name||'User' })); }
                else queue.push({ ws, exp: m.exp||0, name: m.name||'User', t:Date.now() });
                break; }
            case 'cancel': rmFromQueue(ws); break;
            case 'move': { const o = otherInRoom(m.room, ws); if(o) o.send(JSON.stringify({ type:'move', cell:m.cell, symbol:m.symbol })); break; }
            case 'result': { const o = otherInRoom(m.room, ws); if(o) o.send(JSON.stringify({ type:'result', outcome:m.outcome })); break; }
            case 'report': lbUpsert(m.name, m.exp, m.avatar); break;
            case 'leaderboard': ws.send(JSON.stringify({ type:'leaderboard', list: lbTop(10) })); break;
        }
    });
    ws.on('close', ()=>{ rmFromQueue(ws); for(const [id,r] of rooms){ if(r.a===ws||r.b===ws){ const o = r.a===ws?r.b:r.a; if(o.readyState===WebSocket.OPEN) o.send(JSON.stringify({ type:'oppLeft' })); rooms.delete(id); break; } } });
    ws.on('pong', ()=>{ ws.isAlive = true; });
});

const interval = setInterval(()=>{ wss.clients.forEach(ws=>{ if(ws.isAlive === false) return ws.terminate(); ws.isAlive = false; ws.ping(); }); }, 30000);
wss.on('close', ()=>clearInterval(interval));

server.listen(PORT, ()=>console.log('TicTacToe WS on port '+PORT));
