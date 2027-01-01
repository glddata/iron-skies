// Render the breech, pressure pulse and returning bolt once per barrel.
export function cannonSample(rate:number,barrel:number){
 const out=new Float32Array(Math.ceil(rate*.16));
 let seed=12345+barrel,body=0,air=0;
 const tau=2*Math.PI, pitch=[1,.96,1.04,.985][barrel%4];
 for(let i=0;i<out.length;i++){
  const t=i/rate,noise=(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1;
  body+=(noise-body)*(1-Math.exp(-tau*740/rate));
  air+=(noise-air)*(1-Math.exp(-tau*4100/rate));
  const phase=tau*pitch*(82*t+1.65*(1-Math.exp(-112*t)));
  const thud=(.62*Math.sin(phase)+.35*Math.sin(phase*2.12))*Math.exp(-39*t);
  const crack=(1.85*body+.68*(air-body))*Math.exp(-63*t);
  const u=t-.032,bolt=u<0?0:(.24*Math.sin(tau*730*u)+.17*Math.sin(tau*1273*u)+.6*air)*Math.exp(-132*u);
  out[i]=.78*Math.tanh((thud+crack+bolt)*1.6)*Math.min(1,t*1800)*Math.min(1,(.16-t)*200);
 }
 return out;
}
