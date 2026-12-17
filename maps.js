const diagrams=[
 {title:'Доска',points:[[33,88,44],[34,14,44],[35,54,23],[36,40,44],[38,31,81]],art:`
 <path fill="#f3da9f" d="M0 0h360v218H0z"/>
 <path fill="#fcf1d0" d="M0 0h360v161Q187 112 0 170"/>
 <path d="M49 105C21 106 11 168 75 174S214 210 203 174" stroke="#15475d" fill="none" stroke-width="6"/><path d="M187 170l31-5" stroke="#143444" stroke-width="18"/>
 <path d="M43 69C122 36 286 35 341 95C293 156 112 151 43 122Q53 96 43 69" fill="#ffb540" stroke="#06606b" stroke-width="5"/>
 <path d="M105 53L131 141L159 143L134 49M148 48L176 144H185L157 48" fill="#ff784c"/>
 <path d="M52 96h284" stroke="#fffae5" stroke-width="3"/><path d="M68 74q6 19 0 43l25 9q9-22 0-58" fill="#134659"/>
 `},
 {title:'Волна',points:[[97,14,63],[139,36,26],[240,46,54],[137,64,69],[138,86,48]],art:`
 <path fill="#c1efee" d="M0 0h360v218H0Z"/><circle fill="#ffde6e" cx="279" cy="51" r="32"/>
 <path fill="#18959b" d="M0 65Q59 7 110 36C229 30 242 103 360 96V218H0"/>
 <path fill="#3fd2be" d="M126 45Q261 55 360 106V176L96 202Q187 113 126 45"/>
 <path fill="#076885" d="M89 44Q240 116 102 199Q200 182 302 173Q227 158 238 120Q185 158 197 99Q175 47 89 44"/>
 <path fill="#fffef2" d="M0 67Q8 38 32 44Q34 7 69 21Q90 2 117 29Q155 33 189 69Q135 49 114 75Q98 95 120 123Q147 126 127 158Q110 183 187 189Q249 177 360 182V218H0"/>
 <path fill="#a2ece3" d="M0 123Q17 71 42 100Q54 69 89 98Q50 96 87 125Q109 110 104 147Q105 167 60 163Q53 183 0 157M0 211Q145 185 360 201V218H0"/>
 <path fill="none" stroke="#c7fff3" stroke-width="4" d="M238 82Q252 164 322 162M213 69Q248 115 205 152"/>
 `}
];
function mapView(id){
 const m=diagrams.find(m=>m.points.some(p=>p[0]===id));
 return '<h2>'+words[id].en+sound(id)+'</h2><div class="diagram"><svg viewBox="0 0 360 218">'+m.art+'</svg>'+m.points.map(([i,x,y],j)=>btn('choose:'+i,j+1,'pin','style="left:'+x+'%;top:'+y+'%"')).join('')+'</div>'
}
function mapGame(){
 game={title:'Покажи на схеме',index:0,hits:0,miss:0,queue:diagrams.flatMap(m=>shuffle(m.points).map(([id])=>({k:'map',id})))};
 step()
}
