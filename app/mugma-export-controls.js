/* Expose the reader typography settings in Export Studio without moving them. */
(() => {
  const drawer=document.querySelector('#burrowExport .v52drawer');
  const font=document.getElementById('exFont');
  const size=document.getElementById('exSize');
  const type=document.getElementById('bookType');
  if(!drawer||!font||!size||!type)return;
  const group=document.createElement('fieldset');
  group.className='mugma-export-typography';
  const legend=document.createElement('legend');legend.textContent='Export font';group.append(legend);
  const fontLabel=document.createElement('label');fontLabel.textContent='Font family';
  const fontInput=font.cloneNode(true);fontInput.id='mugmaExportFont';fontInput.removeAttribute('onchange');fontInput.value=font.value;
  fontLabel.append(fontInput);group.append(fontLabel);
  const sizeLabel=document.createElement('label');sizeLabel.textContent='Font size';
  const sizeInput=document.createElement('input');sizeInput.type='number';sizeInput.id='mugmaExportFontSize';sizeInput.min='12';sizeInput.max='32';sizeInput.step='1';sizeInput.value=size.value;sizeLabel.append(sizeInput);group.append(sizeLabel);
  const note=document.createElement('small');note.textContent='Changes apply to the export preview and downloaded HTML. Print sizes are converted to points.';group.append(note);
  const style=document.createElement('style');style.textContent='.mugma-export-typography{display:grid;gap:10px;min-width:0;padding:12px;border:1px solid #766385;border-radius:12px}.mugma-export-typography label{display:grid;gap:6px}.mugma-export-typography small{line-height:1.4;color:inherit;opacity:.8}';document.head.append(style);
  drawer.prepend(group);
  const refresh=()=>{type.value='match';type.dispatchEvent(new Event('change',{bubbles:true}));};
  fontInput.addEventListener('change',()=>{font.value=fontInput.value;font.dispatchEvent(new Event('change',{bubbles:true}));refresh()});
  const updateSize=()=>{const value=Math.max(12,Math.min(32,Number(sizeInput.value)||17));sizeInput.value=String(value);size.value=String(value);size.dispatchEvent(new Event('change',{bubbles:true}));refresh()};
  sizeInput.addEventListener('change',updateSize);
  font.addEventListener('change',()=>{fontInput.value=font.value});size.addEventListener('change',()=>{sizeInput.value=size.value});
})();