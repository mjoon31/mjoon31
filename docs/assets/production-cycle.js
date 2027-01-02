(() => {
  const body = document.querySelector('.cycle-body');
  if (!body) return;
  const svg = body.querySelector('.cycle-lines');
  const start = body.querySelector('.cycle-start');
  const end = body.querySelector('.cycle-end');
  const node = body.querySelector('li strong');
  function drawCycle() {
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const a = start.getBoundingClientRect(), b = end.getBoundingClientRect(), n = node.getBoundingClientRect();
    const x = a.right - box.left, right = box.width - 2;
    const top = a.top + a.height / 2 - box.top, bottom = b.top + b.height / 2 - box.top;
    const center = n.left + n.width / 2 - box.left;
    const first = a.bottom - box.top, last = b.top - box.top;
    const bend = Math.min(11, (right - x) * .48);
    svg.querySelector('.loop').setAttribute('d',
      'M '+x+' '+bottom+' H '+(right-bend)+' Q '+right+' '+bottom+' '+right+' '+(bottom-bend)+
      ' V '+(top+bend)+' Q '+right+' '+top+' '+(right-bend)+' '+top+' H '+(x+1));
    svg.querySelector('.spine').setAttribute('d','M '+center+' '+first+' V '+(last-1));
    svg.querySelector('.tips').setAttribute('d',
      'M '+(x+6)+' '+(top-4)+' l -5 4 5 4 M '+(center-4)+' '+(last-6)+' l 4 5 4 -5');
  }
  const observer = new ResizeObserver(drawCycle);
  [body,start,end,node].forEach(el=>observer.observe(el));
  drawCycle();
})();
