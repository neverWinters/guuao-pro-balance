(()=>{
  'use strict'
  const el=id=>document.getElementById(id)
  const video=el('player'), toggle=el('toggle'), speed=el('speed'), section=document.querySelector('.player')
  const views=[el('perspective'),el('side')], phases=[...document.querySelectorAll('[data-seek]')]
  const slow=()=>speed.getAttribute('aria-pressed')==='true'
  let restore=0, wanted=!matchMedia('(prefers-reduced-motion:reduce)').matches
  let raf=null, phase=-1, angle=0, version=0
  // Cada punto viene de la proyección de la escena, antes de comprimir los videos.
  const anchors=[{"roller":[[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.86,571.33],[595.95,571.3],[596.16,571.23],[596.57,571.1],[597.19,570.89],[598.08,570.59],[599.26,570.18],[600.73,569.65],[602.51,568.98],[604.6,568.16],[606.99,567.16],[609.67,565.97],[612.62,564.58],[615.83,562.96],[619.25,561.1],[622.88,558.98],[626.65,556.6],[630.56,553.94],[634.54,551.0],[638.57,547.78],[642.61,544.29],[646.62,540.52],[650.56,536.49],[654.4,532.23],[658.11,527.74],[661.66,523.05],[665.02,518.19],[668.18,513.19],[671.12,508.08],[673.83,502.89],[676.29,497.66],[678.52,492.41],[680.5,487.18],[682.25,482.01],[683.77,476.93],[685.06,471.95],[686.16,467.11],[687.06,462.44],[687.78,457.94],[688.35,453.66],[688.78,449.59],[689.08,445.75],[689.28,442.16],[689.39,438.82],[689.43,435.74],[689.42,432.93],[689.36,430.38],[689.28,428.11],[689.18,426.09],[689.07,424.34],[688.96,422.84],[688.85,421.58],[688.76,420.56],[688.69,419.75],[688.63,419.15],[688.58,418.72],[688.56,418.45],[688.54,418.31],[688.53,418.25],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.24],[688.53,418.25],[688.54,418.29],[688.55,418.39],[688.57,418.57],[688.6,418.86],[688.64,419.28],[688.7,419.84],[688.76,420.56],[688.84,421.44],[688.93,422.5],[689.02,423.74],[689.12,425.16],[689.21,426.78],[689.3,428.59],[689.37,430.59],[689.42,432.78],[689.44,435.17],[689.42,437.73],[689.35,440.48],[689.22,443.4],[689.03,446.49],[688.76,449.74],[688.41,453.13],[687.97,456.66],[687.42,460.32],[686.75,464.1],[685.97,467.97],[685.07,471.94],[684.03,475.97],[682.85,480.06],[681.54,484.2],[680.08,488.36],[678.47,492.53],[676.72,496.7],[674.82,500.84],[672.79,504.95],[670.61,509.0],[668.3,512.99],[665.87,516.89],[663.32,520.7],[660.67,524.41],[657.91,527.99],[655.07,531.45],[652.16,534.76],[649.19,537.93],[646.18,540.95],[643.13,543.82],[640.07,546.52],[637.02,549.06],[633.98,551.43],[630.98,553.64],[628.02,555.69],[625.13,557.58],[622.32,559.31],[619.61,560.9],[617.0,562.34],[614.51,563.63],[612.16,564.8],[609.95,565.84],[607.89,566.77],[605.99,567.58],[604.26,568.29],[602.7,568.91],[601.31,569.44],[600.09,569.88],[599.05,570.25],[598.17,570.56],[597.46,570.8],[596.9,570.99],[596.47,571.13],[596.18,571.22],[595.99,571.29],[595.89,571.32],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33],[595.85,571.33]],"labels":[[666,220],[857,302]],"knee":[565.68,425.68]},{"roller":[[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.47,565.37],[696.56,565.34],[696.8,565.25],[697.25,565.1],[697.94,564.86],[698.93,564.51],[700.23,564.04],[701.85,563.43],[703.82,562.66],[706.13,561.72],[708.78,560.58],[711.75,559.24],[715.02,557.68],[718.56,555.87],[722.36,553.8],[726.36,551.46],[730.55,548.84],[734.87,545.93],[739.28,542.72],[743.74,539.23],[748.21,535.45],[752.65,531.39],[757.01,527.07],[761.26,522.5],[765.36,517.71],[769.29,512.72],[773.01,507.56],[776.51,502.27],[779.76,496.87],[782.75,491.4],[785.48,485.9],[787.94,480.39],[790.14,474.92],[792.07,469.51],[793.75,464.19],[795.19,459.01],[796.4,453.97],[797.39,449.11],[798.2,444.45],[798.83,440.0],[799.3,435.78],[799.64,431.82],[799.86,428.1],[799.98,424.66],[800.03,421.48],[800.01,418.58],[799.95,415.96],[799.85,413.61],[799.74,411.54],[799.62,409.74],[799.5,408.19],[799.38,406.9],[799.28,405.85],[799.2,405.02],[799.13,404.4],[799.08,403.97],[799.05,403.69],[799.04,403.54],[799.03,403.49],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.48],[799.03,403.52],[799.04,403.62],[799.07,403.81],[799.1,404.11],[799.15,404.54],[799.21,405.12],[799.28,405.85],[799.37,406.76],[799.47,407.84],[799.57,409.12],[799.68,410.58],[799.78,412.25],[799.88,414.11],[799.95,416.17],[800.01,418.43],[800.03,420.89],[800.0,423.53],[799.93,426.37],[799.79,429.39],[799.58,432.58],[799.28,435.94],[798.89,439.46],[798.4,443.12],[797.79,446.92],[797.06,450.84],[796.2,454.87],[795.19,458.99],[794.04,463.2],[792.74,467.47],[791.28,471.79],[789.67,476.14],[787.89,480.52],[785.95,484.89],[783.85,489.24],[781.6,493.57],[779.19,497.84],[776.64,502.05],[773.95,506.19],[771.13,510.23],[768.19,514.16],[765.14,517.98],[762.0,521.66],[758.78,525.21],[755.49,528.61],[752.15,531.86],[748.78,534.94],[745.4,537.86],[742.02,540.61],[738.65,543.19],[735.33,545.6],[732.06,547.84],[728.86,549.92],[725.75,551.83],[722.75,553.58],[719.86,555.17],[717.11,556.62],[714.5,557.93],[712.06,559.1],[709.78,560.14],[707.68,561.06],[705.76,561.87],[704.03,562.57],[702.5,563.18],[701.15,563.69],[699.99,564.12],[699.03,564.47],[698.23,564.76],[697.61,564.97],[697.15,565.13],[696.82,565.25],[696.61,565.32],[696.5,565.36],[696.46,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37],[696.45,565.37]],"labels":[[666,220],[857,302]],"knee":[647.36,419.58]}]
  const sights=el('sights'), pointers=el('pointers')
  const labels=['hinge','cushion'].map(id=>{
    const group=el(id)
    return {label:group.querySelector('g'),box:group.querySelector('rect'),paths:group.querySelectorAll('path'),dot:group.querySelector('circle')}
  })
  let drawn=-1
  function drawGuides(seconds,force=false){
    if(pointers.hasAttribute('hidden'))return
    const frame=Math.max(0,Math.min(179,Math.floor(30*seconds+.0001)))
    const key=frame+180*angle
    if(drawn===key&&!force)return
    drawn=key
    const width=Math.max(250,Math.min(video.clientWidth,video.clientHeight*4/3))
    const scale=Math.min(1.6,Math.max(.86,515/width))
    const g=anchors[angle]
    const points=[g.knee,g.roller[frame]]
    labels.forEach(({label,box,paths,dot},j)=>{
      const [x,y]=points[j]
      const [u,v]=g.labels[j]
      const w=j===0?190:122
      label.setAttribute('transform','translate('+u+','+v+') scale('+scale+')')
      box.setAttribute('x',-w/2);box.setAttribute('width',w)
      dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',Math.max(8.8,9*scale))
      const line='M'+u+' '+v+' L'+x+' '+y
      paths.forEach(segment=>segment.setAttribute('d',line))
    })
  }
  const watch=new ResizeObserver(()=>drawGuides(video.readyState?video.currentTime:restore,true))
  watch.observe(video)
  sights.onclick=()=>{
    const visible=pointers.hasAttribute('hidden')
    pointers.toggleAttribute('hidden',!visible)
    sights.setAttribute('aria-pressed',String(visible))
    sights.setAttribute('aria-label',visible?'Ocultar guías de posición':'Mostrar guías de posición')
    sights.querySelector('span').textContent=visible?'Ocultar guías':'Ver guías'
    drawGuides(video.readyState?video.currentTime:restore,true)
  }

  function reflect(){
    const on=!video.paused
    el('play').toggleAttribute('hidden',on)
    el('pause').toggleAttribute('hidden',!on)
    toggle.setAttribute('aria-label',on?'Pausar':'Reproducir')
  }
  function present(){
    const s=video.readyState?video.currentTime:restore
    drawGuides(s)
    const step=s<.6||s>=5.6?0:s<2.6?1:s<3.1?2:3
    el('position').value=String(s)
    el('elapsed').textContent=s.toFixed(1).replace('.',',')+' / 6 s'
    if(phase!==step){
      phase=step
      phases.forEach((b,i)=>b.setAttribute('aria-pressed',String(step===i)))
    }
  }
  function animate(){
    if(raf!==null)cancelAnimationFrame(raf)
    raf=null
    present()
    if(!video.paused)raf=requestAnimationFrame(animate)
  }
  function pauseAt(t){
    wanted=false
    video.pause()
    restore=t
    if(video.readyState)video.currentTime=t
    present()
  }
  function run(){
    wanted=true
    const current=version
    video.play().catch(()=>{if(current===version&&video.paused){wanted=false;reflect()}})
  }
  function togglePlay(){if(video.paused)run();else pauseAt(video.currentTime)}
  function ready(){
    video.muted=true
    video.playbackRate=slow()?.5:1
    if(restore>0)video.currentTime=Math.min(restore,5.98)
    if(wanted)run()
    else present()
  }
  video.addEventListener('loadedmetadata',ready)
  video.addEventListener('play',reflect)
  video.addEventListener('playing',()=>{reflect();animate()})
  video.addEventListener('pause',()=>{reflect();animate()})
  video.addEventListener('seeked',present)
  video.addEventListener('error',()=>{el('problem').hidden=false;reflect()})
  el('retry').onclick=()=>{el('problem').hidden=true;wanted=true;video.load()}
  el('overlay').onclick=togglePlay
  toggle.onclick=togglePlay
  el('reset').onclick=()=>{restore=0;if(video.readyState)video.currentTime=0;present()}
  speed.onclick=()=>{speed.setAttribute('aria-pressed',String(!slow()));video.playbackRate=slow()?.5:1}
  el('position').oninput=e=>pauseAt(Number(e.target.value))
  phases.forEach(b=>b.onclick=()=>{
   pauseAt(Number(b.dataset.seek))
   if(section.getBoundingClientRect().top<0)section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  })
  views.forEach((b,i)=>b.onclick=()=>{
    if(angle===i)return
    if(video.readyState){restore=video.currentTime;wanted=!video.paused}
    version++
    angle=i
    const file=i?'extension-09-perfil':'extension-09'
    views.forEach((item,k)=>item.setAttribute('aria-pressed',String(i===k)))
    el('angle').textContent=i?'Vista lateral':'Vista 3/4'
    el('problem').hidden=true
    video.poster='../'+file+'.webp'
    video.src='../'+file+'.mp4'
    video.load()
  })
  const zoom=el('zoom')
  const expanded=()=>section.classList.contains('expanded')
  function report(){
    const large=expanded()||Boolean(document.fullscreenElement)
    zoom.setAttribute('aria-label',large?'Reducir video':'Ampliar video')
    el('enlarge').toggleAttribute('hidden',large)
    el('shrink').toggleAttribute('hidden',!large)
  }
  document.addEventListener('fullscreenchange',report)
  zoom.onclick=async()=>{
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(expanded())section.classList.remove('expanded')
    else{
      try{await section.requestFullscreen()}catch{section.classList.add('expanded')}
    }
    report()
  }
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&expanded()){section.classList.remove('expanded');report()}
    if(e.code==='Space'&&e.target===document.body){e.preventDefault();togglePlay()}
  })
  const copy=async(name,target)=>{
    const content=el(name)
    try{
      await navigator.clipboard.writeText(content.textContent)
      el(target).textContent='Prompt copiado.'
    }catch{
      const range=document.createRange()
      range.selectNodeContents(content)
      const sel=window.getSelection()
      if(sel){sel.removeAllRanges();sel.addRange(range)}
      el(target).textContent='El texto quedó seleccionado. Usa Copiar en tu dispositivo.'
    }
  }
  el('copy').onclick=()=>copy('original','feedback')
  el('second').onclick=()=>copy('first','feedbackScene')
  const direct=()=>['#escena','#prompt'].includes(location.hash)
  function anchor(){
    if(direct()){el('prompt').open=true;el(location.hash.slice(1)).scrollIntoView({block:'start'})}
  }
  window.addEventListener('hashchange',anchor)
  window.addEventListener('load',anchor)
  if(video.error)el('problem').hidden=false
  if(video.readyState>=1)ready()
  if(direct()){wanted=false;pauseAt(0);anchor()}
  reflect();present()
})()

