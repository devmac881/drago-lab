const cuts=[
['Leg press','Set the seat with your coach. Keep your back and hips against the pad and plant both feet on the platform.','Bend your knees until just before your hips would roll up. Press through your feet, keeping knees in line with toes. Ease into the top.','Log the machine load for each set. Start easy and increase only while the reps stay smooth. Note the seat setting.','The first shot is always wide. We need the whole leg press in frame before we find out which lever moves the seat.','The machine has seventeen adjustments. Today we discover which one makes the seat move.'],
['Incline dumbbell press','Use a gentle incline. Plant your feet, settle your shoulder blades against the bench and start with the weights near your upper chest.','Keep your wrists above your elbows. Press up, then lower slowly through a comfortable range.','Enter the weight of ONE dumbbell. Two 25s go down as 25.','This is where we start filling out that seven-dollar polo. Wardrobe has high hopes.','Two dumbbells. One number. The accounting department has been very clear about this.'],
['Push-ups','Hands just outside shoulder width. Brace your middle so shoulders, hips and ankles move together.','Lower your chest, then push the floor away. If your hips sag, use a sturdy raised surface for your hands.','Enter clean reps. If you elevated your hands, note the height so you can repeat it.','That first push-up after the press is the plot twist.','The floor has declined to move. You will have to.'],
['Lat pulldown','Adjust the thigh pad. Take a comfortable grip and sit tall with a slight backward lean.','Draw your elbows down toward your sides. Bring the bar toward your upper chest, then let it rise slowly. Keep your torso steady.','Record the stack setting and reps. Note which handle you used.','Picture your elbows heading for your back pockets. The camera stays still. So does your torso.','The bar travels. The athlete remains seated. We have eliminated the rowing boat.'],
['Inverted rows','Have your coach secure and test the bar. Hang beneath it, feet planted, body braced. A higher bar makes this easier.','Pull your chest toward the bar. Lower under control, keeping your hips in line with your shoulders.','Enter reps and the rack hole or bar height. Note bent or straight knees.','It’s a push-up, except the cinematographer is lying on the floor.','Bar height changes the experiment. Record it or we are comparing two different movies.'],
['Seated dumbbell press','Sit against a nearly upright bench with feet planted. Hold the weights near shoulder height, elbows slightly forward.','Press overhead as far as comfortable without arching your back. Lower slowly to shoulder level.','Enter weight per hand and reps. Note the bench setting.','The chest scene already hired your shoulders as extras. Now they get top billing.','Backrest provided. Please use it.'],
['Lateral raises','Stand tall with light dumbbells at your sides. Keep a soft bend in your elbows and your arms slightly forward.','Lift out to the sides to about shoulder height or lower. Ease back down without shrugging or swinging.','Enter weight per hand and controlled reps. If you need momentum, try lighter bells.','This is the scene where five pounds develops a personality.','If the knees are launching the weights, the legs have infiltrated shoulder day.'],
['Incline dumbbell curls','Lean against the angled bench. Let your arms hang comfortably, palms forward.','Bend your elbows to curl the bells, keeping your upper arms still. Lower slowly without forcing the stretch.','Log each dumbbell’s weight and the number of reps per arm.','The sleeves are getting nervous. Keep your elbows quiet.','We have isolated the biceps. Please do not invite the entire torso.'],
['Rope pushdowns','Face the high pulley. Hold the rope with your elbows near your ribs. Start with your forearms bent.','Straighten your elbows and let the rope ends separate slightly. Control the return while keeping your upper arms still.','Log the stack weight and reps. Note the machine if you switch stations.','The triceps have been doing supporting work all picture. Give them their close-up.','The weight stack should make less noise than the soundtrack.'],
['Hanging knee raises','Use a secure bar and comfortable grip. If grip is tired, ask about a supported captain’s chair.','Bring your knees toward your torso with a small pelvic curl. Lower slowly and let any swinging settle before repeating.','Enter clean reps and note whether you used support.','The gripping finale. Unfortunately, quite literally.','Pendulum motion detected. Wait for the specimen to settle.'],
['Forearm plank','Put elbows under shoulders. Brace your abdomen, squeeze your glutes and keep your neck relaxed.','Breathe steadily. Keep shoulders, hips and ankles aligned. End the hold when you lose that position.','Enter actual seconds. The 90-second button is for rest between rounds.','Thirty seconds. Somehow the longest unbroken take in the entire film.','Clock verified. Time has not actually slowed down.'],
['Leg raises','Confirm the variation and pairing with your coach. For lying raises, lie on your back with knees slightly bent.','Raise your legs under control. Lower only as far as you can keep your lower back stable. Bend your knees more if needed.','Log reps and note the variation. The text leaves the last superset partner unspecified.','We’re missing half a page of the script. Ask the director what goes with these.','The final pairing is classified. Consult the pharmacist.']
]
let enabled=true
try{enabled=localStorage.getItem('lk.cues')!=='off'}catch{}
function direction(i){
 const g=groups[db.b],second=g.indexOf(i)===1
 if(i===0)return 'After each set, rest as needed. After set three, open Chest.'
 if(i>=9)return ['Two sets of 10. Check the core sequence with your coach.','Two holds of 30 seconds. Enter each hold separately.','Three sets of 15 as written. Confirm the pairing, then review your log.'][i-9]
 return second?'Rest after the pair, then return to '+ex[g[0]][0]+'. After round three, open '+blocks[db.b+1]+'.':'Next up, '+ex[g[1]][0]+'. Log the same round number on both cards.'
}
function cue(i){
 const c=cuts[i]
 const audio=typeof window!=='undefined' && window.speechSynthesis && window.SpeechSynthesisUtterance ? '<button class=voice onclick="listen('+i+',this)">▶ Listen</button>' : ''
 return '<details class=cut open><summary>▶ &nbsp; TAKE '+String(i+1).padStart(2,'0')+' &nbsp; / &nbsp; Director’s notes</summary><div class=lines>'+audio+'<p class=aside><span class=rockline>'+c[4]+'</span><span class=dragline>'+c[5]+'</span></p>'+['Set up','Move','Log','Next'].map((name,n)=>'<div><b>'+name+'</b><span>'+(n===3?direction(i):c[n+1])+'</span></div>').join('')+'</div></details>'
}
function switchNotes(toggle){
 if(toggle){stopTrack();enabled=!enabled}
 const btn=$('director')
 btn.setAttribute('aria-pressed',String(enabled))
 btn.textContent='Director’s Cut  /  '+(enabled?'ON':'OFF')
 document.body.classList.toggle('quiet',!enabled)
 try{localStorage.setItem('lk.cues',enabled?'on':'off')}catch{}
}
let speaking=null
function stopTrack(){
 if(speaking){let old=speaking;speaking=null;old.textContent='▶ Listen';window.speechSynthesis.cancel()}
}
function listen(i,btn){
 const active=speaking===btn
 stopTrack()
 if(active)return
 const c=cuts[i],rock=document.body.classList.contains('rocky')
 const text=[c[0]+'.',c[rock?4:5],c[1],c[2],c[3],direction(i)].join(' ')
 const msg=new SpeechSynthesisUtterance(text)
 msg.lang='en-US';msg.rate=rock?1:.94
 msg.onend=()=>{if(speaking===btn){speaking=null;btn.textContent='▶ Listen'}}
 msg.onerror=()=>{if(speaking===btn){speaking=null;btn.textContent='No audio · Retry'}}
 speaking=btn;btn.textContent='■ Stop';window.speechSynthesis.speak(msg)
}
if(typeof window!=='undefined'){window.addEventListener('hashchange',stopTrack);window.addEventListener('pagehide',stopTrack)}
