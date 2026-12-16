/* Orbit's small, local intent model. Each labeled utterance trains a cosine
   k-nearest-neighbors classifier using word, bigram and subword TF-IDF. */
const OrbitIntent=(()=>{
  const corpus={
    brief:'brief|briefing|daily brief|morning briefing|evening summary|day summary|quick update|recap|catch me up|how is my day|summarize my day|tell me about my day|give an overview|my daily stats|todays highlights|how am i doing today|what is happening today|today so far|show my summary|how was my day',
    steps:'steps|step count|how many steps have i walked|how many steps have i done|steps walked|how far have i walked in steps|how many steps today|my progress|how am i doing on my steps|how close to my goal|step goal|walking progress|steps left|how many more steps to reach my target|how much left to go|how many steps remaining|remaining steps|hit 10k|did i reach my goal|complete my goal|kitne steps hue|kitne steps bache hain',
    walk:'walk|plan walk|plan my walk|take a walk|how long should i walk|how long to reach my goal|how many minutes of walking|can i go for a walk|walk outside|how to hit my steps|help me reach my goal|how long to hit 10k|finish my steps|walk plan|schedule a walk|when should i walk|suggest a walk|walking time|how long will it take to walk',
    activity:'activity|open activity|show activity|what are my activity rings|my fitness|exercise|active minutes|workout summary|how active was i|movement today|how many minutes have i moved|fitness stats|my activity today',
    distance:'distance|how far have i walked|how far did i walk today|how far have i travelled|how many miles|how many kilometers|km|how far did i walk|distance covered|how far have i gone|how far have i walked today|walking distance',
    calories:'calories|how many calories did i burn|energy burned|kcal|calorie burn|active calories|calories today',
    heart:'heart|heart rate|pulse|pulse rate|what is my heart rate|how fast is my heart beating|heartbeat|my bpm|how many beats per minute|check heart rate|show my pulse|heart health|hr',
    battery:'battery|power|battery life|charge|how much charge is left|remaining battery|battery percentage|how much power left|is my battery low|how charged is my watch|battery kitni hai',
    weather:'weather|forecast|weather forecast|temperature|how hot is it outside|how cold is it|how warm is it|is it sunny|whats the weather like|how is the weather today|will it rain|is it raining|umbrella|sunny outside|how is it outside|raining outside|current weather|cloudy|mausam kaisa hai|degrees',
    wind:'wind|wind speed|windy|humidity|how humid is it|how windy is it|current humidity|breeze',
    time:'time|clock|what time is it|current time|local time|tell time|time please|kitne baje hain|right now time',
    date:'date|day|what day is it|what day is today|todays date|current date|day of the week|which month is it|what year is it|today date|calendar|aaj ki date',
    timer:'timer|countdown|set a timer|start timer|create countdown|set timer for minutes|start countdown|count down|minutes|minute timer|seconds|seconds timer|time me for a minute|short timer|timer lagao',
    remaining:'timer remaining|timer status|how long left on my timer|how much time is left|what is left on the countdown|how long until my timer ends|how much longer|time remaining|time left|how much time do i have left|is my timer running',
    pause:'pause timer|pause|hold my timer|pause countdown|pause my current timer',
    resume:'resume timer|resume|resume countdown|unpause|continue timer|continue countdown',
    reset:'stop timer|cancel timer|cancel countdown|clear timer|reset timer|stop countdown|reset|cancel my current timer',
    settings:'settings|adjust display|customize|customise|change color|change colour|change watch face|switch to analog|digital clock|watch preferences|watch settings|always on display|turn off animation|different theme|switch units',
    home:'home|return home|go back|watch face|go to face|show me my watch|open home screen',
    help:'help|hello|who are you|what can you do|hey orbit|hi|hey|assistant|what can i ask you|how does this work|how can you help|guide|options|commands|can you help me|thanks'
  };
  const dictionary=new Map(),items=[];
  const stop=new Set('a an the is me my your our to about could do would can has have how i of in tell are you please what show for it s be did on now this orbit and'.split(' '));
  function features(input){
    const words=input.toLowerCase().replace(/['’]s\b/g,'').replace(/[-_]/g,' ').match(/[a-z0-9]+/g)?.filter(w=>!stop.has(w)&&!/^\d+$/.test(w))||[];
    const f=new Map();
    for(let i=0;i<words.length;i++){
      let w=words[i].replace(/ies$/,'y').replace(/s$/,'');
      if(!w)continue;
      f.set('w:'+w,1.6);
      if(i)f.set('b:'+words[i-1]+' '+words[i],.9);
      w='^'+w+'$';
      for(let j=0;j<w.length-2;j++)f.set(w.slice(j,j+3),.76/Math.sqrt(w.length-2));
    }
    return f;
  }
  for(const [label,list] of Object.entries(corpus)){
    for(const example of list.split('|')){
      const f=features(example);
      f.forEach((_,k)=>dictionary.set(k,(dictionary.get(k)||0)+1));
      items.push({label,f});
    }
  }
  function normalize(f){
    let norm=0;
    f.forEach((v,k)=>{
      const idf=1+Math.log((items.length+1)/(1+(dictionary.get(k)||0)));
      const weight=v*idf;norm+=weight*weight;f.set(k,weight);
    });
    norm=Math.sqrt(norm)||1;
    f.forEach((v,k)=>f.set(k,v/norm));
    return f;
  }
  items.forEach(it=>normalize(it.f));
  function predict(text){
    const q=normalize(features(text));
    const neighbors=items.map(it=>{
      let sim=0;
      it.f.forEach((v,k)=>sim+=v*(q.get(k)||0));
      return {label:it.label,sim};
    }).sort((a,b)=>b.sim-a.sim).slice(0,5);
    const votes=new Map();
    for(const {label,sim} of neighbors)votes.set(label,(votes.get(label)||0)+sim**5);
    const winner=[...votes].sort((a,b)=>b[1]-a[1])[0][0];
    return neighbors[0].sim<.32?'unknown':winner;
  }
  const digits='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  function duration(text){
    text=text.toLowerCase().replace(/(\d)-(?=[a-z])/g,'$1 ').replace(/\bhalf (an? )?hour\b/g,'30 minutes').replace(/\bhalf (a )?minute\b/g,'30 seconds').replace(/\ban? (minute|second|hour)/g,'1 $1').replace(/\b[a-z]+\b/g,w=>digits.includes(w)?String(digits.indexOf(w)):({thirty:'30',forty:'40',fifty:'50',sixty:'60'}[w]||w));
    const m=text.match(/\b(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\b/);
    if(m)return +(m[1]||0)*3600+Number(m[2])*60+Number(m[3]);
    const terms=[...text.matchAll(/(\d+(?:\.\d+)?)\s*(h(?:ou)?rs?|h|m(?:in(?:ute)?s?)?|s(?:ec(?:ond)?s?)?)\b/g)];
    if(!terms.length)return null;
    return Math.round(terms.reduce((sum,t)=>sum+Number(t[1])*({h:3600,m:60,s:1}[t[2][0]]),0));
  }
  return {predict,duration};
})();
if(typeof module!=='undefined')module.exports=OrbitIntent;
