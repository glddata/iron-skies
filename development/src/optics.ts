// All passes work in scene-linear light until the last colour conversion.
const reconstruction = `
 varying vec2 v;
 uniform sampler2D zTex,image;
 uniform mat4 invP;
 uniform vec2 pixel;
 vec3 positionAt(vec2 uv){
  vec4 p=invP*vec4(uv*2.-1.,texture2D(zTex,uv).r*2.-1.,1.);
  return p.xyz/p.w;
 }
 float lightness(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`;

// Meter a grid in log luminance on the GPU. Cap the contribution of
// cannon flashes and the solar disc. Brightness adapts faster on exit.
export const meter = `
 varying vec2 v;
 uniform sampler2D image,previous;
 uniform float dt;
 void main(){
  float sum=0.;
  for(int y=0;y<6;y++)for(int x=0;x<10;x++){
   vec2 uv=(vec2(float(x),float(y))+.5)/vec2(10.,6.);
   float l=dot(texture2D(image,uv).rgb,vec3(.2126,.7152,.0722));
   sum+=log2(clamp(l,.015,1.1));
  }
  float target=clamp(pow(.105/exp2(sum/60.),.43),.84,1.28);
  float old=texture2D(previous,vec2(.5)).r;
  float exposure=mix(old,target,1.-exp(-dt*(target<old?4.8:2.1)));
  gl_FragColor=vec4(old<.1?target:exposure,0.,0.,1.);
 }`;

// Quarter-size shadowed dust volume. March in the moving canyon's frame,
// dithering sample positions rather than shifting the sun on camera roll.
export const shafts =
  reconstruction +
  `
 #include <packing>
 uniform sampler2D atlas,dust;
 uniform mat4 shadowX,world;
 uniform vec3 axis;
 uniform float travel,clock,marine;
 void main(){
  vec3 delta=mat3(world)*positionAt(v);
  float reach=min(184.,length(delta));
  vec3 ray=normalize(delta),origin=world[3].xyz;
  float g=.7,phase=(1.-g*g)/pow(max(.09,1.+g*g-2.*g*dot(axis,ray)),1.5);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  float mist=0.,cover=0.;
  vec3 start=(shadowX*vec4(origin,1.)).xyz;
  vec3 stepUV=mat3(shadowX)*ray;
  for(int j=0;j<32;j++){
   float dist=reach*((float(j)+jitter)/32.);
   vec3 q=origin+ray*dist;
   vec3 coord=start+stepUV*dist;
   float lit=step(coord.z-.00035,unpackRGBAToDepth(texture2D(atlas,coord.xy)));
   vec2 drift=vec2(q.x+q.y*.48-clock*1.1,q.z-travel+q.y*.35)/vec2(92.,96.);
   float plume=textureLod(dust,drift,1.5).r;
   float density=(.15+1.85*smoothstep(.31,.64,plume))*exp(-max(q.y,0.)*.063);
   float fade=1.-smoothstep(115.,184.,dist);
   density*=fade*smoothstep(2.,12.,dist);
   float inside=1.-smoothstep(.43,.5,max(abs(coord.x-.5),abs(coord.y-.5)));
   mist+=density*mix(.15,lit,inside);
   cover+=density;
  }
  float optical=cover*reach/32.*.0016;
  float glow=mix(1.,.055,marine)*mist*reach/32.*.0036*(.36+phase*.38);
  gl_FragColor=vec4(glow,optical,min(400.,length(delta)),1.);
 }`;

// Half-size screen-space ambient occlusion. Reconstruct the surface normal
// from the less discontinuous neighbour on each axis to avoid silhouette halos.
export const contacts =
  reconstruction +
  `
 void main(){
  // Half-resolution pixel centres can fall exactly between depth texels.
  // Snap both the reconstruction ray and sample to the same source pixel.
  vec2 centre=(floor(gl_FragCoord.xy)*2.+.5)*pixel;
  vec3 p=positionAt(centre);
  vec2 ex=vec2(pixel.x,0.),ey=vec2(0.,pixel.y);
  vec3 r=positionAt(centre+ex)-p,l=p-positionAt(centre-ex);
  vec3 u=positionAt(centre+ey)-p,d=p-positionAt(centre-ey);
  vec3 n=cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(d.z)?u:d);
  n*=inversesqrt(max(1e-12,dot(n,n)));
  float shade=0.;
  float radius=clamp(-p.z*.057,.44,3.2);
  vec2 reach=vec2(1./invP[0][0],1./invP[1][1])*(.5*radius/max(.2,-p.z));
  vec3 bloom=vec3(0.);
  for(int i=0;i<12;i++){
   float a=float(i)*2.399963;
   vec2 dir=vec2(cos(a),sin(a));
   float t=(float(i)+.8)/12.;
   vec3 offset=positionAt(centre+floor(dir*reach*t/pixel+.5)*pixel)-p;
   float len=max(.001,length(offset));
   shade+=max(0.,dot(n,offset)/len-.11)*(1.-smoothstep(radius*.2,radius,len));
   vec3 c=texture2D(image,v+dir*pixel*t*3.).rgb;
   bloom+=c*smoothstep(1.25,3.6,max(c.r,max(c.g,c.b)));
  }
  float ao=min(.46,shade*.21)*(1.-smoothstep(75.,155.,-p.z));
  gl_FragColor=vec4(bloom/12.,ao);
 }`;

export const resolve =
  reconstruction +
  `
 uniform sampler2D fogTex,fx,adapt;
 uniform vec4 jets[2];
 uniform float heat,clock;
 // Distance to a projected exhaust axis in units of viewport height.
 float wake(vec4 line){
  vec2 aspect=vec2(pixel.y/pixel.x,1.);
  vec2 p=(v-line.xy)*aspect,d=(line.zw-line.xy)*aspect;
  float t=clamp(dot(p,d)/max(.000001,dot(d,d)),0.,1.);
  float radius=.023+.064*t;
  return smoothstep(.02,.24,t)*(1.-smoothstep(.58,1.,t))*
    (1.-smoothstep(.16,1.,length(p-t*d)/radius));
 }
 void main(){
  vec2 uv=v;
  if(heat>.02){
   float mask=heat*max(wake(jets[0]),wake(jets[1]));
   if(mask>.001){
    float f=clock*24.;
    vec2 a=vec2(v.x*pixel.y/pixel.x,v.y);
    vec2 eddy=sin(a.yx*243.+f+1.7*sin(a*128.-f*.6))+.45*sin(a*502.+f*1.4);
    uv+=mask*.0038*eddy*vec2(pixel.x/pixel.y,1.);
   }
  }
  vec3 base=texture2D(image,uv).rgb;
  float depth=min(400.,length(positionAt(v)));
  vec2 haze=vec2(0.);
  float total=0.,ao=0.,weight=0.;
  vec3 halo=vec3(0.);
  for(int i=0;i<8;i++){
   float a=float(i)*.785398;
   vec2 dir=vec2(cos(a),sin(a));
   vec3 fog=texture2D(fogTex,v+dir*pixel*2.8).rgb;
   float w=1./(1.+abs(depth-fog.z)*.45);
   haze+=w*fog.rg;total+=w;
   vec2 tap=v+dir*pixel*1.6;
   float matchZ=1./(1.+abs(depth-length(positionAt(tap)))*3.);
   ao+=texture2D(fx,tap).a*matchZ;weight+=matchZ;
   halo+=texture2D(fx,v+dir*pixel*4.8).rgb;
  }
  haze/=total;
  float distanceFade=smoothstep(5.,26.,depth);
  haze*=distanceFade;
  float lum=lightness(base);
  base*=1.-ao/weight*(1.-smoothstep(.4,1.6,lum));
  // Copper light through dust and violet skylight in the shaded gorge.
  vec3 colours=base*exp(-haze.y)+vec3(1.,.49,.155)*haze.x+vec3(.063,.071,.118)*haze.y;
  // Retain the amber edge of a blast instead of clipping all channels.
  vec3 bloom=(halo/8.+texture2D(fx,v).rgb)*.105;
  colours+=bloom/(1.+.36*bloom);
  colours*=mix(vec3(1.),vec3(1.,.97,.89),smoothstep(1.4,3.6,lum));
  float shadow=1.-smoothstep(.018,.24,lightness(colours));
  colours*=mix(vec3(1.05,.987,.96),vec3(.81,.92,1.23),shadow);
  colours*=clamp(texture2D(adapt,vec2(.5)).r,.84,1.28);
  gl_FragColor=vec4(colours,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
