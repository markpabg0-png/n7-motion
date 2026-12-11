import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig, interpolate, spring, Img, staticFile} from 'remotion';
import match from './match.json';
type Match=typeof match;
const red='#ED202E';
const N7Motion:React.FC<Match>=(m)=>{
 const f=useCurrentFrame(),{fps}=useVideoConfig(); const t=f/fps;
 const cuts=[0,5,12,22,32,40]; const scene=Math.min(4,cuts.findIndex((v,i)=>i>0&&t<v)-1<0?4:cuts.findIndex((v,i)=>i>0&&t<v)-1); const local=f-cuts[scene]*fps;
 const enter=spring({frame:local,fps,config:{damping:22,stiffness:110}}); const exit=interpolate(t,[cuts[scene+1]-.35,cuts[scene+1]],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const logo=(path:string,name:string)=><div style={{width:260,textAlign:'center'}}>{path?<Img src={staticFile(path)} style={{width:170,height:170,objectFit:'contain'}}/>:<div style={{fontSize:42,fontWeight:900}}>{name}</div>}</div>;
 const heading=(s:string)=><div style={{fontSize:46,fontWeight:900,letterSpacing:4,color:red}}>{s}</div>;
 return <AbsoluteFill style={{background:'#0A0A0C',color:'white',fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
 <AbsoluteFill style={{background:'radial-gradient(ellipse at 75% 38%, #65111e 0%, #171015 45%, #0A0A0C 75%)'}}/>
 {Array.from({length:7},(_,i)=><div key={i} style={{position:'absolute',width:12+i*4,height:2500,background:i%2? '#ED202E':'#68121c',opacity:.12+i*.025,left:i*220-500+Math.sin(t*.7)*60,top:-350,transform:'rotate(32deg)'}}/>)}
 <div style={{position:'absolute',left:70,top:130,right:150,display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'3px solid '+red,paddingBottom:24}}>{m.brandLogo?<Img src={staticFile(m.brandLogo)} style={{width:210,height:90,objectFit:'contain'}}/>:<div style={{fontWeight:1000,fontStyle:'italic',fontSize:66}}>N7 <span style={{fontSize:32,color:red}}> / FOOTBALL</span></div>}<div style={{fontSize:25}}>MOTION</div></div>
 <div style={{position:'absolute',left:70,right:155,top:320,bottom:390,display:'flex',flexDirection:'column',justifyContent:'center',gap:38,opacity:exit*enter,transform:`translateY(${(1-enter)*100}px)`}}>
 {scene===0&&<>{heading('ПОСЛЕ СВИСТКА')}<div style={{fontSize:110,fontWeight:950,fontStyle:'italic',lineHeight:1}}>{m.home}<br/><span style={{color:red}}>{m.away}</span></div><div style={{height:8,background:red,width:700*enter}}/><div style={{fontSize:42}}>РАЗБОР МАТЧА</div></>}
 {scene===1&&<>{heading('ИТОГ МАТЧА')}<div style={{display:'flex',justifyContent:'space-between'}}>{logo(m.homeLogo,m.home)}{logo(m.awayLogo,m.away)}</div><div style={{fontSize:250,fontWeight:950,fontStyle:'italic',textAlign:'center',letterSpacing:-15}}>{m.score}</div><div style={{height:8,background:red}}/></>}
 {scene===2&&<>{heading(m.heroCaption)}{m.heroPhoto&&<Img src={staticFile(m.heroPhoto)} style={{width:'100%',height:620,objectFit:'contain',transform:`scale(${1+local/6000})`}}/>}<div style={{fontSize:105,fontWeight:950,fontStyle:'italic',lineHeight:1}}>{m.hero}</div><div style={{height:10,width:350,background:red}}/></>}
 {scene===3&&<>{heading('СТАТИСТИКА')}<div style={{fontSize:85,fontWeight:950,fontStyle:'italic'}}>ГОЛЫ</div>{m.stats.map((s,i)=><div key={s.label} style={{background:'#ffffff0d',padding:30,borderLeft:'8px solid '+red}}><div style={{fontSize:32}}>{s.label}</div><div style={{fontSize:100,fontWeight:900}}>{Math.round(s.value*enter)}</div><div style={{height:12,background:'#333'}}><div style={{height:12,background:i?red:'white',width:`${s.value/Math.max(1,...m.stats.map(x=>x.value))*100*enter}%`}}/></div></div>)}</>}
 {scene===4&&<>{heading('БОЛЬШЕ ФУТБОЛА')}<div style={{fontSize:120,fontWeight:950,fontStyle:'italic'}}>ДО<br/>СВИСТКА<span style={{color:red}}>.</span></div><div style={{background:red,padding:30,fontSize:42,fontWeight:900}}>ПОДПИШИСЬ В TELEGRAM</div><div style={{fontSize:55,fontWeight:900}}>{m.handle}</div></>}
 </div><div style={{position:'absolute',left:70,right:155,bottom:300,display:'flex',gap:10}}>{cuts.slice(0,-1).map((_,i)=><div key={i} style={{height:6,flex:1,background:i<=scene?red:'#555'}}/>)}</div><div style={{position:'absolute',left:70,bottom:240,fontSize:30,color:'#ddd'}}>{m.handle}</div></AbsoluteFill>;
};
registerRoot(()=> <Composition id="N7Motion" component={N7Motion} defaultProps={match} durationInFrames={2400} fps={60} width={1080} height={1920}/>);