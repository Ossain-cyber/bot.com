export function el(tag, attrs={}, ...children){
  const e = document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){
    if(k === 'class') e.className = v;
    else if(k === 'onclick' && typeof v === 'function') e.addEventListener('click', v);
    else if(k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else e.setAttribute(k,v);
  }
  for(const c of children){ if(c==null) continue; if(c instanceof Node) e.appendChild(c); else e.appendChild(document.createTextNode(String(c))); }
  return e;
}
