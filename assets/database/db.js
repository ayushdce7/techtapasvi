/* =====================================================================
   LEAD STORAGE  →  Google Sheet (Excel-compatible) via Google Apps Script
   1. Deploy the provided apps-script-Code.gs as a Web App (see steps).
   2. Paste the Web App URL (ends with /exec) below.
   ===================================================================== */
const SCRIPT_URL = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';

const QUEUE_KEY = 'tt_pending_leads';
const scriptConfigured = () => SCRIPT_URL && SCRIPT_URL.indexOf('PASTE_') === -1;

function readQueue(){ try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch(e){ return []; } }
function writeQueue(q){ try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); } catch(e){} }

async function postToSheet(payload){
  await fetch(SCRIPT_URL, { method:'POST', mode:'no-cors', body:new URLSearchParams(payload) });
}
async function sendToSheet(fields){
  const payload = Object.assign({}, fields, {
    page_url: location.href,
    referrer: document.referrer || '',
    user_agent: navigator.userAgent,
    submitted_at: new Date().toISOString()
  });
  if (!scriptConfigured()){
    console.warn('[TechTapasvi] SCRIPT_URL not set — lead kept only in this browser. Paste your Apps Script URL.');
    const q = readQueue(); q.push(payload); writeQueue(q);
    return false;
  }
  try { await postToSheet(payload); return true; }
  catch(e){ const q = readQueue(); q.push(payload); writeQueue(q); return false; }
}
async function flushQueue(){
  if (!scriptConfigured()) return;
  const q = readQueue(); if (!q.length) return;
  const left = [];
  for (const p of q){ try { await postToSheet(p); } catch(e){ left.push(p); } }
  writeQueue(left);
}