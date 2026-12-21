function world(){
 drawNursery();bougainvillea();plantTextures()
 flat(0,-.11,-80,1700,1650,0x93a17d,7)
 flat(-10,.001,-112,593,615,0xd1cabc,2)
 finishBlock()
 network();crossing();shops();southCampus();gate();classWing();ying();library();track();oldTown();courtyard();outskirts();remapBounds()
 console.log('geometry',idx/36,chunks.length,'labels',ah,'colliders',walls.length)
 upload();materialMaps();staticMesh=mesh();dynMesh=mesh(true);verts=new Float32Array(910000);bake()
}

const people=[[65,23,65,60,29,1],[71,69,128,68,42,0],[0.4,-9,0.4,9,14,2],[-0.64,-9,-0.64,9,13,3],[52,-25,32,-86,42,2],[-44,-110,-44,-197,57,3],[-40,-192,11,-198,40,4],[-38,-141,22,-165,45,5],[-47,-249,-166,-258,67,1],[-97,-231,-168,-223,48,0],[27,67,60,67,21,4],[23,-108,-32,-103,43,2],[-120,-343,-130,-313,26,3],[36.94,78.29,37,78.29,0,4],[62,78.14,62,78.14,0,5],[-180.13,-244.18,-180.13,-244.18,0,2],[62,26,62,26,0,3],[71,78,71,78,0,1],[...libWorld(.96,-9.1),...libWorld(.96,-9.1),0,3],[23,-175,44,-131,38,0],[-5,-98,31,-92,21,3],[-134,-227,-205,-222,40,5],[10,-15.35,52,-15.35,29,2],[18,15.5,64,15.5,36,3]]
function student(x,y,z,angle,step,k){
 let side=sin(angle),front=cos(angle),K=k%2?.945:1,near=hypot(x-player.x,z-player.z)<12
 let pt=(u,h,v)=>[x+(u*front+v*side)*K,y+(h+abs(step)*.025)*K,z+(-u*side+v*front)*K]
 let shirt=[0xd1d1c5,0xedeae6,0x698698,0xb3976b,0x3f6460,0x914439][k],jean=[0x2e3f50,0x404958,0x1f2533,0xd4ccbd,0x283036,0x303745][k]
 let skin=0xc98f69,hair=k===3?0x352220:0x191817,bag=k===3?0x89523d:0x283544
 let bulb=(p,a,b,c,d,s=7)=>(near?smoothOval:ball)(...p,a*K,b*K,c*K,d,s)
 flat(x,y+.026,z,1.24,.94,0x21232a,8)
 flat(x-.43,y+.018,z-.27,1.43,.85,0x323234,8)
 rod(pt(0,.847,0),pt(0,1.353,.014),.166*K,shirt,10,.186*K)
 bulb(pt(0,1.337,0),.212,.078,.135,shirt)
 rod(pt(0,1.345,.012),pt(0,1.511,.017),.069*K,skin,8,.062*K)
 for(let s of [-1,1]){
  let a=step*s,hip=pt(s*.086,.89,0),knee=pt(s*.089,.485,a*.184+.061),foot=pt(s*.099,.109+max(0,-a)*.101,a*.297)
  foot[1]-=abs(step)*.025
  rod(hip,knee,.096*K,jean,8,.072*K);rod(knee,foot,.073*K,jean,8,.051*K)
  bulb([foot[0]+side*.038,foot[1]-.023,foot[2]+front*.038],.077,.068,.119,0xd6d1c7)
  let sh=pt(s*.179,1.323,0),el=pt(s*.239,1.063,-a*.111),hand=pt(s*.234,.809,-a*.21+.086)
  bulb(sh,.073,.065,.075,shirt)
  rod(sh,el,.073*K,skin,7,.049*K);rod(el,hand,.051*K,skin,7,.031*K)
  rod(sh,pt(s*.217,1.15,-a*.072),.081*K,shirt,8,.075*K)
  bulb(hand,.041,.084,.039,skin)
  if(k<5){
   rod(pt(s*.143,1.39,.066),pt(s*.16,1.047,.084),.025,bag,5)
   rod(pt(s*.143,1.39,.066),pt(s*.13,1.325,-.166),.024,bag,5)
  }
 }
 if(k<5){
  bulb(pt(0,1.115,-.179),.167,.235,.104,bag)
  bulb(pt(0,1.033,-.255),.145,.113,.054,k===3?0x795237:0x394857)
 }
 bulb(pt(0,1.567,.021),.111,.148,.121,skin,10)
 bulb(pt(0,1.628,-.009),.117,.111,.126,hair,10)
 bulb(pt(0,1.571,-.045),.113,.112,.101,hair)
 if(k%2){bulb(pt(0,1.509,-.099),.106,.177,.092,hair);bulb(pt(.016,1.422,-.135),.074,.124,.076,hair)}
 if(near){
  for(let s of [-1,1]){
   bulb(pt(.095*s,1.561,.013),.021,.033,.02,skin)
   bulb(pt(.042*s,1.569,.127),.013,.006,.008,0x382522)
   rod(pt(s*.023,1.588,.134),pt(s*.062,1.593,.122),.005,0x49302a,5)
  }
  bulb(pt(0,1.535,.138),.018,.025,.013,0xbf835f)
  rod(pt(-.022,1.497,.127),pt(.022,1.497,.127),.004,0x894c42,6)
 }
}
function cat(x,z,t){
 let c=0xf99739,m=0xfff3ce,h=.579+sin(t*2)*.018
 flat(x,.125,z,1.15,1.17,0x302335,8)
 ball(x,.347,z,.226,.296,.232,c);ball(x,.306,z+.145,.146,.231,.091,m)
 ball(x,h,z+.069,.257,.216,.211,c,9)
 ball(x,h-.076,z+.199,.175,.096,.092,m)
 for(let s of [-1,1]){
 ball(x+s*.117,.154,z+.171,.093,.084,.101,m)
 rod([x+s*.138,h+.079,z+.077],[x+s*.188,h+.293,z+.035],.111,c,5,.014)
 tri([x+s*.09,h+.15,z+.17],[x+s*.195,h+.142,z+.153],[x+s*.179,h+.261,z+.086],0xfe9291,0,[0,0,1])
 ball(x+s*.095,h+.004,z+.243,.032,.031,.021,ink,6)
 }
 ball(x,h-.036,z+.286,.029,.022,.019,0xa14639,5)
 let a=[x+.111,.196,z-.14],b=[x+.358,.237,z-.238],e=[x+.491,.41,z+sin(t*3)*.177]
 rod(a,b,.069,c);rod(b,e,.068,c);rod(e,[x+.491,.508,e[2]],.069,m)
}
function car(x,z,c){
 flat(x,.06,z,6.36,3.28,0x1a1717,8)
 let roof=[[.0,1.558,.668],[.812,1.508,.724],[1.56,1.057,.87],[1.99,.952,.87],[2.143,.807,.821],[2.18,.617,.802],[2.094,.34,.789]]
 for(let s of [-1,1]){
  let v=(i,k)=>[x+roof[i][0]*s,roof[i][1],z+roof[i][2]*k]
  for(let i=0;i<6;i++)quad(v(i,-1),v(i+1,-1),v(i+1,1),v(i,1),i===1?0x24383e:c,i===1?5:0,norm([.19*i*s,1-i*.14,0]))
  for(let k of [-1,1]){
   quad(v(0,k),v(1,k),v(2,k),[x,1.057,z+.87*k],0x19282d,5,[0,.27,k])
   quad([x,1.057,z+.87*k],v(2,k),[x+s*1.56,.34,z+.79*k],[x,.34,z+.79*k],c,0,[0,0,k])
   for(let i=2;i<6;i++)quad(v(i,k),v(i+1,k),[x+s*roof[i+1][0],.34,z+.789*k],[x+s*roof[i][0],.34,z+.789*k],c,0,[0,0,k])
   rod(v(1,k),v(2,k),.045,c,5);rod(v(0,k),[x,1.041,z+.873*k],.044,0x252c33,5)
   box(x+s*.7,.926,z+k*.867,.211,.036,.064,0xa4a79a)
   for(let [r,d,t] of [[.338,.909,0x1f2125],[.203,.921,0x939591],[.142,.929,0x474747]]){
    rod([x+s*1.392,.376,z+k*.846],[x+s*1.392,.376,z+k*d],r,t,12)
   }
   box(x+s*2.154,.803,z+k*.572,.07,.161,.398,s>0?0xf2ebda:0x98251b,6)
  }
  box(x+s*2.188,.59,z,.031,.205,.97,0x24282b)
  box(x+s*2.209,.59,z,.023,.153,.41,0x254769)
 }
}
let peer=-1
function animateWorld(t){
 peer=-1;let friendDist=3.15
 let v=player
 for(let i=0;i<people.length;i++){
 let [x,z,X,Z,d,k]=people[i],f=d?(t/d+i*.296+.25)%2:0,g=1-abs(1-f)
 let a=x+(X-x)*g,b=z+(Z-z)*g,dist=hypot(a-v.x,b-v.z)
 if(dist>58||dist<.67||((a-v.x)*fw[0]+(b-v.z)*fw[2])<-1)continue
 let y=ground(a,b)+.059+([13,14,15].includes(i)?.149:0)
 if(d&&dist<friendDist&&((a-v.x)*fw[0]+(b-v.z)*fw[2])>dist*.56){peer=i;friendDist=dist}
 student(a,y,b,d?atan2(X-x,Z-z)+(f>1?PI:0):i===18?libAngle:i===13||i===14||i===17?PI:0,d?sin(t*7.6+i):0,k)
 }
 if(abs(v.z)<68)for(let i=0;i<10;i++){
 let dir=i%2?1:-1,z=dir*(2.35+4*(i%3==1))
 car(dir*((t*(i%3==1?10:7)+i*34)%158-79),z,[0xffc837,0x20bbad,white,0xd73428,0x4684d8][i%5])
 }
 cat(-4,-162,t)
 if(state.grown)for(let j=-3;j<=3;j++)for(let s of [-1,1]){
 let x=78+s*.79,z=-44+j
 pole(x,.87,z,.031,.72,green,5)
 for(let k=0;k<8;k++)ball(x+.157*cos(k*PI/4),1.564+.157*sin(k*PI/4),z+.03,.093,.103,.072,yellow,4)
 ball(x,1.56,z+.086,.138,.133,.087,wood,6)
 }
 if(shot){
 let f=clamp((viewTime-shot.t)/1.12,0,1)
 let a=54+(shot.win?0:1.06)*f,b=34.06-5.39*f,h=1.59+1.44*f+6.52*f*(1-f)
 if(f>=1)h=max(.32,h-(viewTime-shot.t-1.12)*5)
 ball(a,h,b,.218,.218,.218,0xe87325,10)
 ring(a,h,b+.011,.225,.015,ink,16,true)
 }else if(hypot(v.x-54,v.z-34)<39)ball(54,.289,34.06,.219,.219,.219,0xed8026,9)
 for(let i=0;i<17;i++){
 let x=(i*8+t*3.3)%141-70,z=-43+sin(i*89)*58,y=34+i%6+sin(i+t*.79)
 for(let k of [-1,1])tri([x-.4,y,z],[x+.38,y,z],[x-.2,y+.43*sin(t*5+i),z+k*.83],white,6)
 }
 for(let j=0;j<98;j++){
 let x=sin(j*254.1)*11+sin(j+t*.71)*1.45,z=(j*47.1)%109-58+sin(t*.53+j),y=(t*.747+j*23.87)%9
 y=9-y+bridgeHeight(x,z)
 if(abs(z-v.z)>25)continue
 let a=t*2+j
 tri([x-.051,y,z-.024],[x+.051,y,z+.023],[x+.026,y+sin(a)*.087,z+.076*cos(a)],j%4?0xff89ae:0xffdb72,6)
 }
}
