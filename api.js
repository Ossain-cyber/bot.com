const API_BASE = '';
let token = localStorage.getItem('token') || '';
export function setToken(t){ token = t; localStorage.setItem('token', t); }
async function req(path, opts={}){
  const headers = { 'Content-Type': 'application/json', ...(opts.headers||{}) };
  if(token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(API_BASE + path, { ...opts, headers });
  if(!res.ok){ const err = await res.json().catch(()=>({error:'Request failed'})); throw new Error(err.error||'Request failed'); }
  return res.json();
}
export const api = {
  login: (email,password)=> req('/api/auth/login', { method:'POST', body: JSON.stringify({email,password}) }),
  channels: ()=> req('/api/channels'),
  messages: (channel)=> req('/api/messages' + (channel?`?channel=${encodeURIComponent(channel)}`:'')),
  sendMessage: (payload)=> req('/api/messages', { method:'POST', body: JSON.stringify(payload) }),
  orders: ()=> req('/api/orders'),
  integrationsList: ()=> req('/api/integrations'),
  saveIntegration: (marketplace, config)=> req('/api/integrations', { method:'POST', body: JSON.stringify({ marketplace, config }) }),
  syncMarketplace: (marketplace)=> req('/api/integrations/sync', { method:'POST', body: JSON.stringify({ marketplace }) }),
  testIntegration: (marketplace)=> req('/api/integrations/test', { method:'POST', body: JSON.stringify({ marketplace }) }),
  aiSuggest: (prompt)=> req('/api/ai/suggest-reply', { method:'POST', body: JSON.stringify({ prompt }) }),
};
