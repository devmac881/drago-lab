function corner(){
 const rock=location.hash==='#rocky'
 document.body.classList.toggle('rocky',rock)
 document.title=rock?'Rocky · Southpaw Training Log':'DRAGO · Training Lab'
 document.querySelector('meta[name="theme-color"]').content=rock?'#0d2034':'#111110'
 $('brand').innerHTML=rock?'<em>★</em> ROCKY <i>/</i> PHILLY':'<em>★</em> DRAGO <i>/</i> LAB'
 $('edition').textContent=rock?'ROCKY':'DRAGO'
 document.querySelector('.eyebrow').textContent=rock?'SOUTH PHILLY  /  1976':'SPORT SCIENCE  /  1985'
 document.querySelector('.slogan').innerHTML=rock?'GO THE<br><span>DISTANCE.</span>':'I MUST<br><span>BREAK YOU.</span>'
 document.querySelector('.stamp').textContent=rock?'ROCKY BALBOA  ★  TRAINING LOG':'IVAN DRAGO  ★  TRAINING LOG'
 $('rocky').setAttribute('aria-current',rock?'page':'false')
 $('drago').setAttribute('aria-current',rock?'false':'page')
}
window.addEventListener('hashchange',corner)
corner()
