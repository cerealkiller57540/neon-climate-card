/* neon-climate-card-v2 v2.0.9
 * Wall-mounted air conditioner in black glass: setpoint on the front panel, moving louver and airflow (WebGL fluid solver).
 * One or several units, each with only the controls its entity declares. No other resource required.
 * MIT License. Embedded fonts: SIL OFL 1.1, see NOTICE.md. */
(function () {
  'use strict';
  const CARD_VERSION = '2.0.9';

  /* Polices embarquées (woff2, SIL OFL 1.1), aucune requête externe.
   * Copyright 2018 The Orbitron Project Authors ; Copyright 2019 The Tilt Project Authors (Tilt Neon, réduite aux chiffres). */
  if (!document.getElementById('neon-font-orbitron')) {
    const s = document.createElement('style');
    s.id = 'neon-font-orbitron';
    s.textContent = "@font-face{font-family:'Orbitron';font-style:normal;font-weight:400 900;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}";
    document.head.appendChild(s);
  }

  if (!document.getElementById('ncc2-font-tilt')) {
    const s = document.createElement('style');
    s.id = 'ncc2-font-tilt';
    s.textContent = "@font-face{font-family:'NCC2 Tilt Neon';font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}";
    document.head.appendChild(s);
  }

  /* L'app Companion n'annonce ni iPad ni mobile de façon fiable : d'où les deux tests. */
  const IS_IPAD = /iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_LOW_POWER = IS_IPAD || /iPhone|iPod|Android|Mobile|HomeAssistant/i.test(navigator.userAgent);
  const NEON_FONTS = [
    'Orbitron','Rajdhani','Share Tech Mono','Exo 2','Roboto','Montserrat',
    'Oswald','Bebas Neue','Inter','Poppins','Space Grotesk','Syne',
    'DM Sans','Playfair Display','Cinzel',
  ];

  let _lang = /^fr/i.test(document.documentElement.lang || '') ? 'fr' : 'en';
  const _EN = {
    'Chaud': 'Heat', 'Froid': 'Cool', 'Sec': 'Dry', 'Ventilation': 'Fan only', 'Chaud et froid': 'Heat and cool', 'Automatique': 'Auto', 'Arrêt': 'Off',
    'Climatiseur': 'Air conditioner', 'Consigne': 'Setpoint', 'Température de la pièce': 'Room temperature', 'Humidité de la pièce': 'Room humidity',
    'Augmenter la consigne': 'Raise setpoint', 'Baisser la consigne': 'Lower setpoint', 'Vitesse': 'Fan speed', 'Volet': 'Louver', 'Côté': 'Side',
    'fermé': 'closed', 'balayage': 'sweep', 'cran': 'position', 'tout à gauche': 'far left', 'gauche': 'left', 'milieu': 'middle', 'droite': 'right', 'tout à droite': 'far right',
    'Allumer': 'Turn on', 'Éteindre': 'Turn off', 'degrés': 'degrees', 'Indisponible': 'Unavailable', 'Entité introuvable': 'Entity not found', "'entity' requis": "'entity' is required",
    'En-tête': 'Header', 'Afficher en-tête': 'Show header', 'Titre': 'Title', 'ex: Climatisation': 'e.g. Air conditioning', 'Icône (mdi)': 'Icon (mdi)', 'Taille titre': 'Title size',
    'Couleur titre': 'Title colour', 'Police': 'Font', '— thème HA —': '— HA theme —', 'Majuscules': 'Uppercase', 'Effets avancés du titre': 'Advanced title effects', 'Épaisseur': 'Weight',
    'Espacement': 'Spacing', 'Italique': 'Italic', 'Titre en dégradé': 'Gradient title', 'Dégradé — départ': 'Gradient — from', 'Dégradé — arrivée': 'Gradient — to', 'Glow du titre': 'Title glow',
    'Taille du glow': 'Glow size', 'Couleur du glow': 'Glow colour', 'Scintillement du titre': 'Title flicker', "Couleur de l'icône": 'Icon colour', "Taille de l'icône": 'Icon size',
    "Taille du glow de l'icône": 'Icon glow size', "Couleur du glow de l'icône": 'Icon glow colour',
    'défaut : comme le titre': 'default: same as title', 'comme le titre': 'same as title',
    'défaut : couleur du titre': 'default: title colour',
    'Mêmes réglages que la neon-entities-card. Text-shadow ci-dessus, si renseigné, remplace le glow.': 'Same settings as neon-entities-card. Text-shadow above, if set, replaces the glow.',
    'Entité principale': 'Main entity', 'Entité climate *': 'Climate entity *', 'Entité climate': 'Climate entity', 'Nom affiché': 'Display name', 'Vide = aucun nom': 'Empty = no name',
    "Icône de l'onglet (mdi)": 'Tab icon (mdi)', "Vide = devinée sur le nom (chambre, bureau, salon…)": 'Empty = guessed from the name (bedroom, office, living room…)',
    'Entités secondaires': 'Secondary entities', 'Entité température': 'Temperature entity', "Facultatif — sinon current_temperature de l'entité climate": 'Optional — otherwise current_temperature of the climate entity',
    'Entité humidité': 'Humidity entity', "Facultatif — sinon current_humidity de l'entité climate": 'Optional — otherwise current_humidity of the climate entity', 'Entité puissance': 'Power entity',
    "Facultatif — l'air ne souffle que si puissance ≥ seuil (sinon selon le mode)": 'Optional — air only blows when power ≥ threshold (otherwise based on the mode)', 'Seuil puissance (W)': 'Power threshold (W)',
    'Sélecteur du volet': 'Louver select', 'Sélecteur du côté': 'Side louver select', "Facultatif — trouvé tout seul sur le même appareil que la clim": 'Optional — found automatically on the same device as the unit',
    'Clims supplémentaires': 'Extra air conditioners', "Facultatif — chaque clim ajoutée devient un onglet.": 'Optional — each added unit becomes a tab.', 'Clim': 'A/C',
    'Affichage': 'Display', 'Forme des onglets': 'Tab shape', 'Onglets': 'Tabs', 'Rail': 'Rail', 'Contenu des onglets': 'Tab content', 'Température': 'Temperature', 'Nom': 'Name',
    "Avec « température », l'onglet de la clim choisie porte son nom : sa température est déjà sur l'écran.": 'With “temperature”, the selected tab shows its name: its temperature is already on the display.',
    'Apparence': 'Appearance', 'Couleurs des modes': 'Mode colours', 'Couleurs des touches et de l’écran': 'Key and display colours', 'Vitesse (touche)': 'Fan speed (key)', 'Volet (touche)': 'Louver (key)', 'Côté (touche)': 'Side (key)',
    'Pièce et humidité': 'Room and humidity', 'Touches + et −': '+ and − keys',
    'Effets': 'Effects', 'Animation air': 'Air animation', 'Qualité': 'Quality', 'Auto — léger sur mobile et tablette (recommandé)': 'Auto — light on phones and tablets (recommended)', 'Complet': 'Full', 'Léger': 'Light', 'Désactivé': 'Off',
    'Démonstration': 'Demo', 'Aucune': 'None', "Force un mode et le souffle à l'écran, sans rien envoyer à la clim.": 'Forces a mode and airflow on screen, sends nothing to the unit.',
    'parcourir': 'browse',
  };
  const _t = (fr) => {
  if (_lang === 'fr' || fr == null || fr === '') return fr;
  const k = String(fr).replace(/\s+/g, ' ').trim();
  return _EN[k] ?? fr;
};
const _setLang = (h, o) => {   // o = instance (card/éditeur) : true tant que LA LANGUE APPLIQUÉE À CETTE INSTANCE n'est pas la bonne
  const l = /^fr/i.test(String(h?.locale?.language || h?.language || '')) ? 'fr' : 'en';
  _lang = l;
  if (o) { if (o._li === l) return false; o._li = l; return true; }
  return false;
};


  /* Valeurs de config interpolées dans le <style> du header : un « ;} » y ouvrirait une règle. */
  const _NCC_CSS_HDR = {
    color: 'color', glow_color: 'color', gradient_from: 'color', gradient_to: 'color',
    icon_color: 'color', icon_glow_color: 'color', badge_color: 'color',
    title_size: 'font-size', icon_size: 'width', font_weight: 'font-weight',
    letter_spacing: 'letter-spacing', title_shadow: 'text-shadow',
  };
  function _nccCssOk(prop, v) {
    if (typeof v === 'number') return Number.isFinite(v);
    if (typeof v !== 'string' || /[<>{};"'`\\]|\/\*|\*\//.test(v)) return false;
    // nombre nu (« 20 ») : _neonHeaderCss le convertit en px
    return /^\s*\d*\.?\d+\s*$/.test(v) || !!globalThis.CSS?.supports?.(prop, v);
  }
  // Couleur de config posée dans un style ou un background : `url(https://…)` y ferait partir une requête externe.
  function _nccColor(v, d) {
    return v != null && v !== '' && _nccCssOk('color', String(v).trim()) ? String(v).trim() : d;
  }
  function _nccCssHdr(hdr) {
    const h = { ...hdr };
    for (const [k, prop] of Object.entries(_NCC_CSS_HDR)) if (h[k] != null && h[k] !== '' && !_nccCssOk(prop, h[k])) delete h[k];
    // nom de police posé entre apostrophes
    if (h.font && !/^[\w \-]+$/.test(h.font)) delete h.font;
    return h;
  }



  /* Air soufflé par une fente : l'air sort vraiment (source de volume) et entraîne celui d'à côté ;
   * la densité de teinte sert de température (froid = tombe, chaud = remonte). */
const Air = (() => {
const VERT = `attribute vec2 a; varying vec2 v; void main(){ v=a*.5+.5; gl_Position=vec4(a,0.,1.); }`;
const H = `precision highp float; varying vec2 v; uniform vec2 px; uniform float dt, t, asp, top; uniform vec2 slot; uniform float V;
  uniform sampler2D A, B;
  float open(vec2 p){ return step(p.y,top); }
  float h1(float n){ return fract(sin(mod(n,289.)*12.9898)*4375.5453); }
  float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float k=i.x+i.y*57.; return mix(mix(h1(k),h1(k+1.),f.x),mix(h1(k+57.),h1(k+58.),f.x),f.y); }
  float inSlot(){ return smoothstep(slot.x-.004,slot.x+.012,v.x)*(1.-smoothstep(slot.y-.012,slot.y+.004,v.x)); }
  float tank(){ return smoothstep(top-.012,top-.004,v.y)*inSlot(); }
  float band(float w){ return step(v.y,top)*smoothstep(top-w,top-w*.6,v.y)*inSlot(); }
  /* volutes larges le long de la fente, communes au débit et à la teinte : la matière dense est celle qui va vite */
  uniform float rel, ph;
  float lobe(float u){ float a=u*4.4+.23*sin(t*.31)+1.1*(n2(vec2(u*2.3+3.,t*.21))-.5)+.5*(n2(vec2(u*5.1+11.,t*.43))-.5);
    return .30+.70*(.5+.5*cos(6.28318*a)); }
  /* bouffées : la fente ne souffle pas en continu, chaque masse descend avec l'air */
  float puff(float u){ return smoothstep(.22,.78,.60*n2(vec2(u*7.+5.,t*.25+1.5*ph))+.40*n2(vec2(u*19.+40.,t*.35+2.2*ph))); }
  float us(float x){ return (x-slot.x)/(slot.y-slot.x); }
  float prof(){ float x=v.x*asp; return mix(.80,.70+.22*lobe(us(v.x)),rel)+.06*(n2(vec2(x*17.,t*1.3+9.))-.5); }`;
const F = {
  force: H + `uniform float buoy, side, drift; void main(){ vec2 u=texture2D(A,v).xy; float d=min(texture2D(B,v).a,1.2);
    float b=band(.03); vec2 g=vec2(side*(v.x-.5)+drift+.10*(n2(vec2(v.x*asp*9.,t*1.7+30.))-.5),-1.)*V*prof(); u=mix(u,g,max(tank(),min(1.,b*50.*dt)));
    u.y+=buoy*.35*d*dt; float dep=max(top-v.y,0.);
    /* le ventilateur porte le jet sur toute sa course : sans cela le cisaillement l'enroule et le fait remonter */
    float k=side*dep/asp, x0=(v.x+(.5*side-drift)*dep/asp)/(1.+k), in_=smoothstep(slot.x-.03,slot.x+.03,x0)*(1.-smoothstep(slot.y-.03,slot.y+.03,x0));
    vec2 jet=vec2(side*(x0-.5)+drift,-1.)*V*(.70+.22*lobe(us(x0))); jet.x+=V*.10*sin(v.x*asp*7.+dep*9.-2.2*ph)*smoothstep(.03,.25,dep);
    u=mix(u,jet*(1.-.35*smoothstep(.1,.5,dep)),in_*open(v)*min(1.,dt*14.*(1.-.6*smoothstep(.15,.45,dep))));
    float far=smoothstep(.08,.40,dep); vec2 w=vec2(v.x*asp*6.,v.y*6.+t*V*2.4);
    u+=(vec2(n2(w),n2(w+41.))-.5)*far*min(d,1.)*dt*V*vec2(16.,8.);
    gl_FragColor=vec4(u*max(open(v),tank()),0.,1.); }`,
  ink: H + `uniform vec3 rgb; uniform float rate, nb, side, drift; void main(){ vec4 c=texture2D(A,v);
    /* filets inclinés comme le souffle, sinon chaque pas de temps imprime un décalage visible */
    float vx=v.x+(side*(v.x-.5)+drift)*(v.y-top)/asp, x=us(vx)*nb, f=abs(fract(x)-.5)*2.;
    float xx=vx*asp+.12*sin(t*.6), L=lobe(us(vx)), th=mix(.62,.10+L*(.35+1.15*puff(us(vx))),rel)+.22*(n2(vec2(xx*10.,t*3.1+20.))-.35)*(.3+L)+.03*(1.-f*f); float s=max(th,0.)*rate; gl_FragColor=mix(c,vec4(rgb*s,s),tank()); }`,
  curl: H + `void main(){ gl_FragColor=vec4(.5*(texture2D(A,v+vec2(px.x,0.)).y-texture2D(A,v-vec2(px.x,0.)).y-texture2D(A,v+vec2(0.,px.y)).x+texture2D(A,v-vec2(0.,px.y)).x),0.,0.,1.); }`,
  vort: H + `uniform float k; void main(){ float L=abs(texture2D(B,v-vec2(px.x,0.)).x),R=abs(texture2D(B,v+vec2(px.x,0.)).x),T=abs(texture2D(B,v+vec2(0.,px.y)).x),D=abs(texture2D(B,v-vec2(0.,px.y)).x),C=texture2D(B,v).x;
    vec2 g=.5*vec2(T-D,L-R); g/=length(g)+1e-3; float far=smoothstep(.05,.40,top-v.y); gl_FragColor=vec4(texture2D(A,v).xy+g*C*k*far*dt*open(v),0.,1.); }`,
  div: H + `uniform float cells; vec2 s(vec2 q){ return texture2D(A,q).xy*open(q); }
    void main(){ float d=.5*(s(v+vec2(px.x,0.)).x-s(v-vec2(px.x,0.)).x+s(v+vec2(0.,px.y)).y-s(v-vec2(0.,px.y)).y); gl_FragColor=vec4(d-band(.03)*V*prof()/cells,0.,0.,1.); }`,
  pres: H + `float s(vec2 q,float c){ if(q.x<0.||q.x>1.||q.y<0.) return 0.; return mix(c,texture2D(A,q).x,open(q)); }
    void main(){ float c=texture2D(A,v).x; gl_FragColor=vec4((s(v+vec2(px.x,0.),c)+s(v-vec2(px.x,0.),c)+s(v+vec2(0.,px.y),c)+s(v-vec2(0.,px.y),c)-texture2D(B,v).x)*.25,0.,0.,1.); }`,
  grad: H + `float s(vec2 q,float c){ if(q.x<0.||q.x>1.||q.y<0.) return 0.; return mix(c,texture2D(B,q).x,open(q)); }
    void main(){ float c=texture2D(B,v).x; vec2 u=texture2D(A,v).xy-.5*vec2(s(v+vec2(px.x,0.),c)-s(v-vec2(px.x,0.),c),s(v+vec2(0.,px.y),c)-s(v-vec2(0.,px.y),c)); gl_FragColor=vec4(mix(texture2D(A,v).xy,u,open(v)),0.,1.); }`,
  adv: H + `uniform float diss; void main(){ vec2 k=vec2(1./asp,1.), u=texture2D(B,v).xy; u=texture2D(B,v-.5*dt*u*k).xy; vec2 q=v-dt*u*k;
    float in_=step(0.,q.x)*step(q.x,1.)*step(0.,q.y); gl_FragColor=texture2D(A,q)*in_/(1.+diss*dt); }`,
  /* masses éclairées par la fente : cœur à contraste raide, halo large, gradient pris à l'échelle des volutes */
  show: H + `float D(vec2 q){ return texture2D(A,q).a; }
    float R(vec2 q,float r){ vec2 e=vec2(r/asp,r); return .25*(D(q+vec2(e.x,0.))+D(q-vec2(e.x,0.))+D(q+vec2(0.,e.y))+D(q-vec2(0.,e.y))); }
    void main(){ vec4 c=texture2D(A,v); float d=c.a; float big=.5*(R(v,.022)+R(v,.045)); vec4 hb=texture2D(A,v+vec2(0.,.02)); vec3 hue=(c.rgb+hb.rgb+1e-4)/(d+hb.a+1e-3); hue/=max(max(hue.r,hue.g),max(hue.b,.01));
      float dep=clamp((top-v.y)/top,0.,1.), lit=exp(-dep*2.4);
      float gy=R(v+vec2(0.,.026),.012)-R(v-vec2(0.,.026),.012), gx=R(v+vec2(.026/asp,0.),.012)-R(v-vec2(.026/asp,0.),.012);
      float sh=clamp(.78+(gy*-.9+gx*.55)*rel,.22,1.7);
      /* auto-ombre : matière traversée entre ce point et la fente */
      float o4=0.; for(int i=1;i<6;i++){ vec2 q=v+vec2(0.,float(i)*.024); o4+=R(q,.012)*smoothstep(top+.01,top-.05,q.y); } float occ=mix(1.,.46+.54*exp(-o4*.26),rel);
      float core=smoothstep(C0,C1,d*.75+big*.25), halo=smoothstep(.02,C1,big);
      float edge=smoothstep(0.,.09,v.x)*smoothstep(1.,.91,v.x)*smoothstep(0.,.30,v.y);
      vec3 o=hue*(core*sh*occ*(.74+.72*lit)+halo*.17*(.6+lit))*edge;
      o+=(vec3(1.)-hue*.5)*pow(core,3.)*smoothstep(.10,.0,top-v.y)*.42*edge;
      o*=smoothstep(top+.004,top-.012,v.y); float al=clamp(max(max(o.r,o.g),o.b),0.,1.); gl_FragColor=vec4(min(o,vec3(al)),al); }`.replace(/C0/g, '.28').replace(/C1/g, '1.2'),
};
class Air {
  /* top : hauteur (0..1 depuis le haut) de la fente ; slot : [x0, x1] en fraction de largeur */
  constructor(cv, { simH = 120, dyeH = 400, top, slot, vanes = 34, passes = 26, dtMax = 1 / 30 }) {
    const o = { alpha: true, antialias: false, depth: false, premultipliedAlpha: true };
    let gl = cv.getContext('webgl2', o); const two = !!gl;
    if (two) { gl.getExtension('EXT_color_buffer_float'); gl.getExtension('EXT_color_buffer_half_float'); } else gl = cv.getContext('webgl', o);
    if (!gl) throw new Error('WebGL indisponible');
    Object.assign(this, { passes, dtMax, gl, cv, asp: cv.width / cv.height, t: 0, on: 0, V: 0, top: 1 - top, slot, vanes, rel: 1, ph: 0 });
    if (two) { this.ty = gl.HALF_FLOAT; this.int = gl.RGBA16F; }
    else { const e = gl.getExtension('OES_texture_half_float'); gl.getExtension('OES_texture_half_float_linear'); gl.getExtension('EXT_color_buffer_half_float'); if (!e) throw new Error('demi-flottant indisponible'); this.ty = e.HALF_FLOAT_OES; this.int = gl.RGBA; }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const sh = (s, k) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    this.p = {};
    for (const k in F) { const p = gl.createProgram(); gl.attachShader(p, sh(VERT, gl.VERTEX_SHADER)); gl.attachShader(p, sh(F[k], gl.FRAGMENT_SHADER)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); this.p[k] = { p, u: {} }; }
    const sw = this.sw = Math.round(simH * this.asp); this.sh = simH;
    this.vel = this.duo(sw, simH); this.pr = this.duo(sw, simH); this.dv = this.fbo(sw, simH); this.cu = this.fbo(sw, simH); this.dye = this.duo(Math.round(dyeH * this.asp), dyeH);
  }
  fbo(w, h) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, this.int, w, h, 0, gl.RGBA, this.ty, null); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('half-float framebuffer not renderable');
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f, w, h }; }
  duo(w, h) { return { r: this.fbo(w, h), w: this.fbo(w, h), swap() { [this.r, this.w] = [this.w, this.r]; } }; }
  run(name, dst, A, B, u = {}) {
    const gl = this.gl, q = this.p[name]; gl.useProgram(q.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.f : null); gl.viewport(0, 0, dst ? dst.w : this.cv.width, dst ? dst.h : this.cv.height);
    const L = k => k in q.u ? q.u[k] : (q.u[k] = gl.getUniformLocation(q.p, k));
    [[A, 'A'], [B, 'B']].forEach(([x, k], i) => { if (!x) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(L(k), i); });
    gl.uniform2f(L('px'), 1 / this.sw, 1 / this.sh); gl.uniform2f(L('slot'), ...this.slot);
    for (const [k, x] of Object.entries({ dt: this.dt, t: this.t % 900, asp: this.asp, top: this.top, V: this.V, rel: this.rel, ph: this.ph % 400, ...u })) Array.isArray(x) ? gl.uniform3f(L(k), ...x) : gl.uniform1f(L(k), x);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  step(dt, P) {
    this.dt = Math.min(dt, this.dtMax); this.t += this.dt; const { vel, pr, dye } = this, k = Math.min(1, this.dt * 1.8);
    this.on += ((P.on ? 1 : 0) - this.on) * k; this.V += ((P.on ? P.speed : 0) - this.V) * k; this.ph += this.V * this.dt;
    this.run('force', vel.w, vel.r.t, dye.r.t, { buoy: P.buoy, side: P.side, drift: P.drift || 0 }); vel.swap();
    this.run('curl', this.cu, vel.r.t); this.run('vort', vel.w, vel.r.t, this.cu.t, { k: P.curl }); vel.swap();
    this.run('div', this.dv, vel.r.t, null, { cells: .024 * this.sh });
    for (let i = 0; i < this.passes; i++) { this.run('pres', pr.w, pr.r.t, this.dv.t); pr.swap(); }
    this.run('grad', vel.w, vel.r.t, pr.r.t); vel.swap();
    this.run('ink', dye.w, dye.r.t, null, { rgb: P.rgb, rate: P.ink * this.on, nb: this.vanes, side: P.side, drift: P.drift || 0 }); dye.swap();
    this.run('adv', dye.w, dye.r.t, vel.r.t, { diss: P.fade }); dye.swap();
    this.run('adv', vel.w, vel.r.t, vel.r.t, { diss: P.drag }); vel.swap();
  }
  vider() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
  destroy() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  draw() { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.run('show', null, this.dye.r.t); }
}
return Air;
})();

  const W = 414, H = 216, TOP = 97, X0 = 34, X1 = 380;
  /* libellé, clé de couleur, défaut, teinte du flux, poussée thermique (négative = l'air descend) */
  const MODES = {
    heat: ['Chaud', 'color_heat', '#ff3d6e', [1, .15, .33], 1.8], cool: ['Froid', 'color_cool', '#4aa3ff', [.13, .50, 1], -1.6],
    dry: ['Sec', 'color_dry', '#1fe0c4', [.05, .85, .72], -.25], fan_only: ['Ventilation', 'color_fan', '#b58cff', [.55, .40, 1], 0],
    heat_cool: ['Chaud et froid', 'color_heat_cool', '#ffe66b'], auto: ['Automatique', 'color_heat_cool', '#ffe66b'], off: ['Arrêt', 'color_off', '#8a90b4', [.4, .4, .5], 0],
  };
  const AUTRES = { color_fan_btn: '#a8ff2e', color_swing: '#ffb52e', color_side: '#ff5ce1', color_sensors: '#5ff2ff', color_setpoint: '#ffe66b' };
  const TOUCHES = { fan: 'color_fan_btn', swing: 'color_swing', cote: 'color_side' };
  const ORDRE = ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'];
  const P = { heat: 'M12 21.200c3.700 0 6.300-2.500 6.300-6 0-4.600-4.200-6.100-4.700-12.400-3.500 2.300-4.600 5.300-4.200 8.200-1.200-.5-1.800-1.500-2-2.700-1.200 1.700-1.700 4-1.700 6.300 0 4.100 2.700 6.600 6.300 6.600z',
    cool: 'M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.300 4.300L12 7l2.700-2.700M9.300 19.700L12 17l2.700 2.700M3.600 11.100l3.700-1-1-3.700M20.400 12.900l-3.700 1 1 3.700M20.400 11.100l-3.700-1 1-3.700M3.600 12.900l3.700 1-1 3.700',
    dry: 'M12 3c3.500 4.200 6 7.400 6 11a6 6 0 0 1-12 0c0-3.600 2.500-6.800 6-11zM9 14.500a3 3 0 0 0 2.600 2.900',
    fan_only: 'M3 8.500h11.500a2.700 2.700 0 1 0-2.600-3.500M3 12.500h16a2.700 2.700 0 1 1-2.600 3.500M3 16.500h8.500a2.200 2.200 0 1 1-2.100 2.900',
    off: 'M12 3.500v8M7 6.700a7.500 7.500 0 1 0 10 0' };
  const demi = (k, x, c) => `<svg x="${x}" y="0" width="11.200" height="24" viewBox="${x} 0 11.200 24" style="filter:none"><path d="${P[k]}" class="${c}"/></svg>`;
  const ico = k => k === 'heat_cool' || k === 'auto'
    ? `<svg viewBox="0 0 24 24" aria-hidden="true">${demi('heat', 0, 'ico-h')}${demi('cool', 12.8, 'ico-c')}</svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
  const LOGOS = [
    [/cuisine|kitchen/, 'M5 10h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM3 10h18M12 10V7M9.500 7h5'],
    [/v[ée]randa|terrasse|conservatory/, 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400'],
    [/garage|atelier|workshop/, 'M3 20V9l9-5 9 5v11M7 20v-8h10v8M7 16h10'],
    [/salon|s[ée]jour|living|lounge/, 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 11.500a2 2 0 0 1 4 0V14h10v-2.500a2 2 0 0 1 4 0V18H3zM5.500 18v2M18.500 18v2'],
    [/chambre|bedroom|enfant|b[ée]b[ée]|\bbed/, 'M3 19.500V5.500M3 16.500h18v3M21 16.500v-3a3 3 0 0 0-3-3h-7v6M7 13.700a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600'],
    [/bureau|office|desk|studio/, 'M4 4.500h16v10.500H4zM12 15v4M8 19.500h8'],
  ];
  const FORCE = { auto: .78, quiet: .36, silent: .36, low: .5, medium: .8, mid: .8, high: 1.15, turbo: 1.4 };
  const CRANS = { top: 1, upper: 2, middle: 3, lower: 4, bottom: 5, fully_closed: 1, quarter_open: 2, half_open: 3, three_quarters_open: 4, fully_open: 5, '1_up': 1, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, '5_down': 5 };
  const COTES = { leftmost: 1, left: 2, middle: 3, center: 3, centre: 3, right: 4, rightmost: 5 };
  const BALAIE = ['swing', 'on', 'vertical', 'both', 'auto'], BALAIE_H = ['swing', 'on', 'horizontal', 'both', 'auto'], FIXE = ['off', 'stop_swing', 'fixed', 'stop'];
  const norm = x => String(x).trim().toLowerCase().replace(/[\s-]+/g, '_');
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const num = v => { if (v == null || v === '') return null; const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
  const fr = (v, n = 1) => { const s = v.toFixed(n); return _lang === 'fr' ? s.replace('.', ',') : s; };
  /* angle de l'air sous l'horizontale (1 = vers la pièce, 5 = vers le bas) ; biais : 90 = droit vers le bas */
  const elev = v => 14 + (v - 1) * 17, biais = v => 90 - (v - 3) * 21;
  /* nom de vitesse inconnu : la force vient de son rang */
  const force = (vit, f) => FORCE[norm(f)] || (vit.length ? .4 + .8 * (Math.max(0, vit.indexOf(f)) + 1) / vit.length : .8);
  const auto = f => norm(f) === 'auto';
  const VIDE = ['unavailable', 'unknown'];

  /* Commandes d'un volet : liste ordonnée de { c: cran 1-5 ou 0 = balayage, calls: appels de service }.
   * Le select, quand il existe, fait seul autorité : il pilote le même réglage que swing_mode sur l'appareil. */
  function volet(selId, sel, modes, service, champ, table, sweeps, id) {
    const out = [], vus = new Set();
    const pose = (c, call) => { if (!vus.has(c)) { vus.add(c); out.push({ c, calls: [call] }); } };
    const viaSel = o => ['select', 'select_option', { entity_id: selId, option: o }], viaCl = o => ['climate', service, { entity_id: id, [champ]: o }];
    const src = sel ? [sel, viaSel] : [modes || [], viaCl];
    for (const o of src[0]) { const c = table[norm(o)]; if (c) pose(c, src[1](o)); }
    if (!vus.size) { const f = src[0].find(o => FIXE.includes(norm(o))); if (f != null) pose(3, src[1](f)); }
    const bal = src[0].find(o => sweeps.includes(norm(o)));
    if (bal != null) pose(0, src[1](bal));
    else if (sel && modes) {
      const on = modes.find(o => sweeps.includes(norm(o))), off = modes.find(o => FIXE.includes(norm(o)));
      if (on != null) { if (off != null) for (const e of out) e.calls.unshift(viaCl(off)); pose(0, viaCl(on)); }
    }
    return out.sort((a, b) => (a.c || 9) - (b.c || 9));
  }

  const GABARIT = `<header class="nhd"></header><div class="main-div"></div>
    <div class="head"><div class="tabs" role="tablist"></div><button class="pw" data-k="off">${ico('off')}</button></div>
    <div class="fit"><div class="stage"><div class="glow"></div>
      <div class="body"></div><div class="vanes"></div><div class="fins"><i></i></div><div class="bevel"></div><div class="lip"></div><div class="hinge"><div class="flap"><i></i><i></i></div></div><canvas></canvas>
      <div class="glass" role="slider" tabindex="0" data-mi="climate">
        <div class="cell l" role="button" tabindex="0" data-mi="room"><svg class="pic" viewBox="0 0 28 28" role="img"><path d="M3 13.500L14 3.500l11 10M6 11.500V24.500H22V11.500"/><path class="f" d="M14 12.500v6"/><circle class="b" cx="14" cy="19.500" r="2.700"/></svg><u><span></span><small>°</small></u></div>
        <div class="sp"><span></span><sup></sup></div>
        <div class="cell r" role="button" tabindex="0" data-mi="hum"><svg class="pic" viewBox="0 0 28 28" role="img"><path d="M11 5.500c4 4.900 6.800 8.400 6.800 12.200a6.800 6.800 0 0 1-13.600 0C4.200 13.900 7 10.400 11 5.500zM7.600 18a3.500 3.500 0 0 0 3 3.300"/><path d="M21.500 3c2 2.500 3.300 4.200 3.300 6a3.300 3.300 0 0 1-6.600 0c0-1.800 1.300-3.500 3.300-6z"/></svg><u><span></span><small> %</small></u></div>
        <div class="msg"></div></div>
      <svg class="scale" viewBox="0 0 ${W} ${H}"><g class="tk"></g><path class="gap"/><path class="rm"/><path class="cur"/></svg>
      <button class="pm" data-k="minus" style="left:130px"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button><button class="pm" data-k="plus" style="left:254px"><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg></button>
      <div class="dock"></div>
    </div></div>`;
  const CSS = `*{box-sizing:border-box;min-width:0}
.head{display:flex;align-items:center;gap:12px;padding:12px 16px 0;font:600 18px Orbitron,var(--primary-font-family,sans-serif);letter-spacing:1px;color:#efe2ff;text-shadow:0 0 12px #a35cff,0 0 3px #a35cff}
.fit{overflow:hidden}
.stage{position:relative;width:414px;height:216px;transform-origin:0 0;isolation:isolate;overflow:hidden}
.stage>*{position:absolute}
.stage canvas,.scale{left:0;top:0;width:414px;height:216px;pointer-events:none}
.glow{inset:0;transition:opacity .8s;background:radial-gradient(ellipse 56% 44% at 50% 98px,color-mix(in srgb,var(--c) 30%,transparent),transparent)}
.body{left:12px;top:4px;width:390px;height:96px;background:url(data:image/webp;base64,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) center/100% 100%}
.vanes{left:31px;top:83px;width:352px;height:12px;mix-blend-mode:color-dodge;background:linear-gradient(180deg,transparent,var(--c));transition:opacity .6s;clip-path:polygon(0 0,100% 0,99% 100%,1% 100%)}
.bevel{left:14px;top:77px;width:386px;height:23px;mix-blend-mode:screen;background:linear-gradient(180deg,transparent 30%,color-mix(in srgb,var(--c) 34%,transparent));clip-path:polygon(0 0,100% 0,96% 100%,4% 100%);transition:opacity .6s}
.lip{left:33px;top:94px;width:348px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#fff 5%,#fff 95%,transparent);box-shadow:0 0 3px var(--c),0 0 9px 1px var(--c),0 0 22px 2px var(--c);transition:opacity .6s}
.vanes,.bevel,.lip,.stage>.glow{opacity:var(--o,0);transition:none}
.hinge{left:32px;top:82px;width:350px;height:14px;perspective:300px;perspective-origin:50% 20px;pointer-events:none}
.flap{position:absolute;inset:0;transform-origin:50% 100%;transform-style:preserve-3d}
.flap i{position:absolute;inset:0;border-radius:2px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.flap i:first-child{background:linear-gradient(180deg,#5d5f70,#2b2c38 12%,#1a1b24 70%,#0c0c12);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.14)}
.flap i:last-child{transform:rotateX(180deg);background:linear-gradient(180deg,color-mix(in srgb,var(--c) 45%,#14141d),#1b1b27 80%);opacity:.9;border-bottom:1px solid color-mix(in srgb,var(--c) 55%,#14141d)}
.glass{left:19px;top:10px;width:376px;height:66px;touch-action:none;cursor:ew-resize;outline:0;background:linear-gradient(112deg,rgba(255,255,255,.10),rgba(255,255,255,.025) 24%,transparent 24.500%)}
.glass:focus-visible{box-shadow:inset 0 0 0 1.500px var(--c)}
.cell{position:absolute;top:8px;line-height:1}
.cell u{display:block;margin-top:7px;text-decoration:none;font-size:21px;font-weight:400;color:#f2f3ff}
.cell small{font-size:14px;font-weight:600;color:#b9bddd}
.sp{position:absolute;left:0;right:0;top:2px;display:flex;justify-content:center;font-weight:300;font-size:44px;line-height:1;letter-spacing:-1px;color:#fff;text-shadow:0 0 18px color-mix(in srgb,var(--c) 75%,transparent)}
.sp span{position:relative}
.sp sup{width:0;overflow:visible;white-space:nowrap;font-size:20px;font-weight:400;line-height:1.500;letter-spacing:0;vertical-align:top}
.off .sp{color:#8f94b8;text-shadow:none}
.scale .tk path{stroke:#6c7198;stroke-width:1;opacity:.75}
.scale .tk .on{stroke:var(--c);opacity:1}
.gap{stroke:var(--c);stroke-width:2;fill:none;filter:drop-shadow(0 0 3px var(--c))}
.rm{fill:#d9dcf5}
.cur{stroke:#fff;stroke-width:2;stroke-linecap:round;filter:drop-shadow(0 0 3px var(--c)) drop-shadow(0 0 5px var(--c))}
.off .tk .on{stroke:#6c7198}
.off .gap{opacity:0}
.off .cur{filter:none;opacity:.6}
button{border:0;background:none;padding:0;color:#b6bbdd;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent}
button svg{fill:none;stroke:currentColor;stroke-width:1.600;stroke-linecap:round;stroke-linejoin:round}
.pm{top:10px;width:44px;height:46px;display:grid;place-items:center;color:#dfe2ff}
.pm svg{width:20px;height:20px}
.pm:active svg{color:var(--c)}
.dock{left:12px;top:166px;width:390px;height:44px;border-radius:14px;display:flex;background:linear-gradient(180deg,rgba(40,40,66,.42),rgba(12,11,26,.62));-webkit-backdrop-filter:blur(9px) saturate(1.300);backdrop-filter:blur(9px) saturate(1.300);box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.07),0 8px 18px -6px #000}
.dock button{position:relative;flex:1;height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;transition:color .25s}
.dock svg{width:23px;height:23px}
.dock .bars,.dock .rays{width:20px;height:20px}
.bars rect{stroke:none;fill:#565b7e}
.bars .on{fill:var(--c)}
.rays path{stroke:#565b7e}
.rays .on{stroke:var(--c);stroke-width:2.200}
.rays circle{fill:currentColor;stroke:none}
.off .bars .on{fill:#9298bd}
.off .rays .on{stroke:#9298bd}
.dock [aria-pressed=true]{color:#fff}
.dock [aria-pressed=true] svg{filter:drop-shadow(0 0 5px var(--c))}
button:focus-visible{outline:2px solid #00e5ff;outline-offset:-3px;border-radius:10px}
.cell.l{left:16px}
.cell.r{right:16px;text-align:right}
.sk-tokyo .cell.l{left:47px}
.sk-tokyo .cell u,.sk-tokyo .sp{font-family:'NCC2 Tilt Neon',sans-serif;font-weight:400}
.sk-tokyo .cell u{font-size:20px;color:#e9fdff;text-shadow:0 0 8px color-mix(in srgb,var(--pic) 78%,#0088a0)}
.sk-tokyo .sp{font-size:50px;top:0;letter-spacing:0;text-shadow:0 0 3px #fff,0 0 8px var(--c),0 0 18px var(--c),0 0 34px var(--c),3px 4px 0 rgba(255,255,255,.07)}
.sk-tokyo .pm{color:var(--reg)}
.sk-tokyo .pm svg{filter:drop-shadow(0 0 4px #ffb300);stroke-width:2.200}
.sk-tokyo .tk path{opacity:.35}
.sk-tokyo .gap{stroke:#fff;stroke-width:2.500;stroke-linecap:round;filter:drop-shadow(0 0 2px var(--c)) drop-shadow(0 0 5px var(--c)) drop-shadow(0 0 8px var(--c))}
.sk-tokyo.off .sp{color:#7e83a8;text-shadow:3px 4px 0 rgba(255,255,255,.05);animation:none}
.sk-hack .cell.l{left:16px}
.sk-hack .sp{text-shadow:-2.500px 0 #ff1f5a,2.500px 0 #00e5ff,0 0 9px var(--c),0 0 20px var(--c),0 0 36px var(--c)}
.sk-hack .sp sup{text-shadow:0 0 3px #fff,0 0 8px var(--c),0 0 18px var(--c)}
.sk-hack.off .sp{text-shadow:3px 4px 0 rgba(255,255,255,.05)}
.sk-hack.off .sp sup{text-shadow:none}
.sk-hack .sp::before,.sk-hack .sp::after{content:attr(data-t);position:absolute;left:0;right:0;top:0;text-align:center;opacity:0;text-shadow:none}
.sk-hack .sp::before{color:#00e5ff;animation:rate 5.300s steps(1) infinite}
.sk-hack .sp::after{color:#ff1f5a;animation:rate 5.300s steps(1) .070s infinite reverse}
.sk-hack.off .sp::before,.sk-hack.off .sp::after{animation:none}
@keyframes rate{0%,90%,97%,100%{opacity:0}91%{opacity:.95;clip-path:inset(18% 0 58% 0);transform:translateX(-9px)}93%{opacity:.95;clip-path:inset(55% 0 22% 0);transform:translateX(11px)}95%{opacity:.95;clip-path:inset(35% 0 48% 0);transform:translateX(-5px)}}
.sk-hack.hit .sp::before{animation:jam .13s steps(1) infinite}
.sk-hack.hit .sp::after{animation:jam .17s steps(1) infinite reverse}
.sk-hack .glass::after{content:"";position:absolute;inset:1px;pointer-events:none;opacity:0;background:linear-gradient(180deg,transparent 12%,#00e5ff66 12% 15%,transparent 15% 38%,#ffffff66 38% 40%,transparent 40% 61%,#ff1f5a77 61% 67%,transparent 67% 84%,#00e5ff55 84% 86%,transparent 86%)}
.sk-hack.big .glass::after{animation:tear .2s steps(1) 3}
.sk-hack.big .cell{animation:slip .2s steps(1) 3}
.sk-hack.big .scale{animation:slip .150s steps(1) 4 reverse}
@keyframes jam{0%{opacity:1;clip-path:inset(12% 0 62% 0);transform:translateX(-10px)}34%{opacity:1;clip-path:inset(52% 0 24% 0);transform:translateX(12px)}67%{opacity:1;clip-path:inset(34% 0 50% 0);transform:translateX(-6px)}}
@keyframes tear{0%{opacity:1;transform:none}30%{opacity:.8;transform:translateY(9px)}60%{opacity:1;transform:scaleY(-1)}85%{opacity:0}}
@keyframes slip{0%{transform:translateX(5px)}30%{transform:translateX(-7px);opacity:.6}60%{transform:translateX(3px)}85%{transform:none}}
.sk-hack .cell{top:12px;height:30px;display:flex;align-items:center;gap:6px}
.sk-hack .cell.l{left:12px}
.sk-hack .cell.r{right:12px}
.sk-hack .cell u{margin:0;font-size:22px}
.pic{width:28px;height:28px;flex:none;fill:none;stroke:var(--pic);stroke-width:1.900;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 2px color-mix(in srgb,var(--pic) 78%,#0088a0)) drop-shadow(0 0 6px color-mix(in srgb,var(--pic) 78%,#0088a0))}
.pic .f{stroke:var(--reg);stroke-width:2.600}
.pic .b{fill:var(--reg);stroke:none}
.sk-hack .glass~.pm{top:14px}
.dock{gap:6px;background:none;box-shadow:none;border-radius:0;-webkit-backdrop-filter:none;backdrop-filter:none}
.dock{justify-content:center}
.dock button{min-width:0;max-width:64px;height:42px;margin-top:1px;border-radius:11px;color:var(--k);border:1.500px solid color-mix(in srgb,var(--k) 72%,transparent);background:linear-gradient(180deg,rgba(255,255,255,.13),transparent 42%),radial-gradient(ellipse at 50% 110%,color-mix(in srgb,var(--k) 42%,transparent),transparent 72%),rgba(9,8,22,.8);box-shadow:inset 0 0 9px color-mix(in srgb,var(--k) 26%,transparent),0 0 7px color-mix(in srgb,var(--k) 30%,transparent);animation:flicker var(--fd) var(--fl) infinite;transition:background .25s,box-shadow .25s}
.dock button svg{stroke-width:1.900;filter:drop-shadow(0 0 4px var(--k))}
.dock .bars,.dock .rays{width:29px;height:29px}
.dock .bars .on{fill:var(--k)}
.dock .bars .a{stroke:#fff;stroke-width:1.700;fill:none}
.dock .rays .r{stroke:color-mix(in srgb,var(--k) calc(var(--r,0)*100%),#565b7e);stroke-width:calc(1.300px + var(--r,0)*1.700px)}
.dock .rays .bal{stroke:#fff;stroke-width:2.900}
.dock .rays circle{fill:var(--k)}
.dock .rays .arc{stroke:var(--k);stroke-width:1.500;fill:none}
.bars.auto rect{animation:casc 2.400s ease-in-out infinite}
.bars.auto rect:nth-of-type(2){animation-delay:.3s}
.bars.auto rect:nth-of-type(3){animation-delay:.6s}
@keyframes casc{0%,70%,100%{opacity:1}35%{opacity:.22}}
.off .bars rect{animation:none}
.dock [aria-pressed=true]{color:#fff;border-color:color-mix(in srgb,var(--k) 45%,#fff);background:linear-gradient(180deg,rgba(255,255,255,.24),transparent 45%),radial-gradient(ellipse at 50% 100%,var(--k),color-mix(in srgb,var(--k) 34%,transparent) 85%),rgba(9,8,22,.8);box-shadow:inset 0 0 10px var(--k),0 0 6px var(--k),0 0 17px var(--k);animation:strike .7s,flicker calc(var(--fd)*.7) .7s infinite}
.dock [aria-pressed=true] svg{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 7px var(--k))}
.tabs{position:relative;flex:1;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;white-space:nowrap;margin:-9px 0}
.tabs::-webkit-scrollbar{display:none}
.tabs:has(>span){margin:-6px 0;overflow:visible}
.tabs>span{margin:0 -14px;padding:8px 14px;overflow:hidden;text-overflow:ellipsis}
.tabs button{position:relative;flex:none;width:46px;height:44px;display:grid;place-items:center;color:var(--e);opacity:.95;transition:color .3s,opacity .25s}
.tabs button::before{content:"";position:absolute;inset:4px 3px;border-radius:11px;opacity:0;background:radial-gradient(ellipse 60% 75% at 50% 100%,color-mix(in srgb,var(--e) 50%,transparent),transparent);transition:opacity .25s}
.tabs button::after{content:"";position:absolute;left:11px;right:11px;bottom:4px;height:2.500px;border-radius:2px;background:#fff;box-shadow:0 0 5px 1px var(--e),0 0 11px 2px var(--e);opacity:0;transform:scaleX(.2);transition:opacity .25s,transform .25s}
.tabs svg{position:relative;width:25px;height:25px;stroke-width:1.900;filter:drop-shadow(0 0 4px var(--e))}
.tabs .eteinte{--e:var(--k-off)!important;color:#a3a8c9;opacity:.75}
.tabs .eteinte svg{filter:none}
.tabs button[aria-selected=true]{opacity:1;color:color-mix(in srgb,var(--e) 40%,#fff)}
.tabs [aria-selected=true]::before,.tabs [aria-selected=true]::after{opacity:1;transform:none}
.head .pw{flex:none;position:relative;width:32px;height:32px;margin:-3px -4px -3px auto;border-radius:50%;display:grid;place-items:center;color:#fff;border:1.500px solid color-mix(in srgb,var(--c) 55%,#fff);background:radial-gradient(circle at 50% 100%,var(--c),color-mix(in srgb,var(--c) 26%,transparent) 85%),rgba(9,8,22,.8);box-shadow:inset 0 0 7px var(--c),0 0 12px color-mix(in srgb,var(--c) 80%,transparent);transition:background .3s,box-shadow .3s}
.head .pw::after{content:"";position:absolute;inset:-7px}
.head .pw svg{width:18px;height:18px;color:inherit;stroke-width:2;filter:drop-shadow(0 0 4px var(--c))}
.head .pw:active{transform:scale(.94)}
.off .head .pw{color:color-mix(in srgb,var(--rouge) 82%,#fff);border-color:color-mix(in srgb,var(--rouge) 60%,transparent);background:rgba(9,8,22,.8);box-shadow:inset 0 0 7px color-mix(in srgb,var(--rouge) 22%,transparent)}
.off .head .pw svg{filter:drop-shadow(0 0 4px var(--rouge))}
.fins{left:33px;top:83px;width:348px;height:12px;overflow:hidden;opacity:calc(var(--o,0)*.75)}
.fins i{position:absolute;inset:0 -14px;transform-origin:50% 0;background:repeating-linear-gradient(90deg,#08060f 0 2px,transparent 2px 8px)}
.dock svg svg{width:11.200px;height:24px}
.dock :is([data-k=heat_cool],[data-k=auto])[aria-pressed=true]{--k:#d9c8ff;background:linear-gradient(180deg,rgba(255,255,255,.22),transparent 45%),linear-gradient(90deg,var(--k-heat) 30%,var(--k-cool) 70%);box-shadow:-5px 0 14px -2px var(--k-heat),5px 0 14px -2px var(--k-cool),inset 0 0 8px rgba(255,255,255,.25)}
.dock [aria-pressed=true] svg svg path{stroke:#fff}
.dock button:active{transform:translateY(1px) scale(.96)}
@keyframes flicker{0%,91%,93%,96%,100%{opacity:1}92%{opacity:.5}95%{opacity:.72}}
@keyframes strike{0%{opacity:.25}8%{opacity:1;filter:brightness(1.9)}14%{opacity:.2}26%{opacity:.95}32%{opacity:.35}46%{opacity:1;filter:brightness(1.6)}54%{opacity:.6}100%{opacity:1;filter:none}}
.nhd{display:flex;align-items:center;gap:16px;padding:8px 16px 7px}
.nohd .nhd{display:none}
.head{padding:10px 16px 9px 13px}
.tabs>span{margin-left:-10px}
.head:has([role=tab]){padding:8px 16px 8px 12px;gap:12px}
.head .tabs:has([role=tab]){margin:0;gap:0;align-items:stretch}
.head .tabs button{flex:1 1 0;min-width:64px;width:auto;height:40px;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 8px;overflow:hidden}
.tabs em,.tabs i{font-style:normal;position:relative}
.tabs svg{flex:none;width:22px;height:22px}
.tabs em{font:700 12px Orbitron,var(--primary-font-family,sans-serif);letter-spacing:.02em;text-shadow:none;overflow:hidden;text-overflow:ellipsis}
.tabs i{font:400 17px 'NCC2 Tilt Neon',sans-serif;letter-spacing:0;text-shadow:0 0 7px var(--e)}
.tabs .eteinte i{text-shadow:none}
.ctemp .tabs em,.cnom .tabs i,.ctemp .tabs [aria-selected=true] i{display:none}
.ctemp .tabs [aria-selected=true] em{display:block}
.head .tabs.serre button{flex-direction:column;gap:1px;padding:0 4px;min-width:50px}
.cnom .head .tabs.serre button{min-width:62px}
.serre svg{width:19px;height:19px}
.serre i{font-size:14px;line-height:15px}
.serre em{font-size:10px;line-height:15px;letter-spacing:0;max-width:100%}
.tabs{--g:#000;--d:#000;-webkit-mask:linear-gradient(90deg,var(--g),#000 28px,#000 calc(100% - 28px),var(--d));mask:linear-gradient(90deg,var(--g),#000 28px,#000 calc(100% - 28px),var(--d))}
.plusg{--g:transparent}
.plusd{--d:transparent}
.ong .head:has([role=tab]){padding:8px 16px 0 22px;margin-bottom:-6px}
.ong .head .tabs button{height:38px}
.ong .head:has([role=tab]) .pw{margin:-6px -4px 0 auto}
.ong .tabs button::before{inset:1px 0 0;border-radius:12px 12px 0 0;border:1.500px solid color-mix(in srgb,var(--e) 30%,#fff);border-bottom:0;background:linear-gradient(180deg,color-mix(in srgb,var(--e) 42%,transparent),color-mix(in srgb,var(--e) 6%,transparent));box-shadow:inset 0 0 9px color-mix(in srgb,var(--e) 70%,transparent)}
.ong .tabs button::after{content:none}
.rail .tabs{border:1.500px solid color-mix(in srgb,var(--p) 55%,transparent);border-radius:12px;background:rgba(9,8,22,.55)}
.rail .tabs button{height:36px}
.rail .tabs button::before{inset:2px;border-radius:9px;background:linear-gradient(180deg,rgba(255,255,255,.16),transparent 45%),radial-gradient(ellipse at 50% 100%,color-mix(in srgb,var(--e) 80%,transparent),color-mix(in srgb,var(--e) 22%,transparent) 85%);box-shadow:inset 0 0 8px var(--e)}
.rail .tabs button::after{content:none}
.card .head{box-sizing:border-box;height:36px;padding:3px 16px 0 13px}
.nohd .head{height:42px;padding-top:8px}
.ong .head:has([role=tab]){height:42px;padding:4px 16px 0 22px;margin-bottom:-6px}
.ong.nohd .head:has([role=tab]){height:46px;padding-top:8px}
.rail .head .tabs button{height:30px}
.rail .serre svg{width:16px;height:16px}
.rail .serre :is(i,em){line-height:13px}
.card .head .pw{margin-top:0;margin-bottom:0;align-self:center}
.ong .head:has([role=tab]) .pw{margin-top:-6px}
:host{display:block;contain:layout style;border-radius:var(--ha-card-border-radius,18px);overflow:hidden}
ha-card.card{contain:layout style paint;box-sizing:border-box;width:100%;overflow:hidden;--c:var(--k-heat);--p:var(--primary-color,#a35cff);--a:var(--accent-color,#22e6ff);--rouge:var(--error-color,#ff4d4d);color:#ece6ff;font-family:var(--primary-font-family,sans-serif);user-select:none;-webkit-user-select:none}
.nhd{display:flex;align-items:center;gap:16px;padding:8px 16px 7px}
.nmc-icon-wrap{flex:none;display:grid;place-items:center;line-height:0}
.nmc-title{line-height:1.2;white-space:nowrap;overflow:visible;text-overflow:ellipsis}
.main-div{height:1px;margin:0 14px;background:linear-gradient(90deg,color-mix(in srgb,var(--p) 55%,transparent),color-mix(in srgb,var(--a) 45%,transparent),color-mix(in srgb,var(--p) 55%,transparent));background-size:200% 100%;animation:ncc2-div-flow 7s linear infinite;-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
@keyframes ncc2-div-flow{from{background-position:0% 0}to{background-position:200% 0}}
/* le filter d'une animation remplace celui de l'élément : le glow de l'icône y est repris par --lueur */
@keyframes nmc-flicker{0%,18%,22%,25%,53%,57%,100%{opacity:1;filter:var(--lueur,) brightness(1)}20%,24%,55%{opacity:.8;filter:var(--lueur,) brightness(1.4) contrast(1.2)}}
/* l'arc de balayage du côté dépasse du viewBox */
.dock .rays{overflow:visible}
:host(.low-power) .main-div,:host(.low-power) .nmc-title,:host(.low-power) .nmc-icon-wrap{animation:none!important}
.tabs ha-icon{position:relative;flex:none;display:grid;place-items:center;width:22px;height:22px;--mdc-icon-size:22px;filter:drop-shadow(0 0 4px var(--e))}
.tabs .eteinte ha-icon{filter:none}.serre ha-icon{width:19px;height:19px;--mdc-icon-size:19px}.rail .serre ha-icon{width:14px;height:14px;--mdc-icon-size:14px}
.rail .head .tabs.serre button{padding:0 4px 1px;gap:0}.rail .serre svg{width:14px!important;height:14px!important}.rail .serre :is(i,em){line-height:13px!important}
.ico-h{stroke:color-mix(in srgb,var(--k-heat) 84%,#fff)}.ico-c{stroke:color-mix(in srgb,var(--k-cool) 82%,#fff)}
.stage .glass{touch-action:pan-y}
[data-mi]{cursor:pointer}.cell:focus-visible{outline:2px solid #00e5ff;outline-offset:3px;border-radius:8px}.cell.vide{visibility:hidden}
.sp{pointer-events:none}.sp.duo{font-size:29px!important;top:13px!important}.sp.duo sup{font-size:15px}
.msg{position:absolute;inset:0 90px;display:none;align-items:center;justify-content:center;text-align:center;font:700 12px/1.3 Orbitron,var(--primary-font-family,sans-serif);color:#b9bddd}
.absente .msg{display:flex}.absente :is(.sp,.pm,.scale){visibility:hidden}.absente .dock{opacity:.35}.absente :is(.dock button,.pw){pointer-events:none;animation:none}.absente .pw{opacity:.35}
button:disabled{opacity:.3;cursor:default}
@media (prefers-reduced-motion:reduce){.card *,.card *::before,.card *::after{animation:none!important}.main-div{animation:none}}
`;

  class NeonClimateCardV2 extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    setConfig(config) {
      if (!config || !config.entity || typeof config.entity !== 'string') throw new Error('neon-climate-card-v2: ' + _t("'entity' requis"));
      const avant = this._L ? this._L[this._i].entity : null;
      this._cleanup();
      if (IS_LOW_POWER) this.classList.add('low-power');
      this._config = config;
      const hdr = config.header && typeof config.header === 'object' ? config.header : {};
      this._hdr = _nccCssHdr(hdr);
      this._hdrOn = config.header !== false && hdr.enabled !== false && !!(hdr.title || hdr.icon);
      const un = o => ({ entity: o.entity, name: o.name == null ? null : String(o.name).trim(), icon: o.icon || '', temp: o.temperature_entity || '', hum: o.humidity_entity || '', pow: o.power_entity || '', seuil: num(o.power_threshold) ?? 10, v: o.vertical_entity || '', h: o.horizontal_entity || '' });
      this._L = [un(config)];
      for (const o of Array.isArray(config.extra_climates) ? config.extra_climates : []) if (o && o.entity && typeof o.entity === 'string' && !this._L.some(c => c.entity === o.entity)) this._L.push(un(o));
      let voulu = avant;
      if (!voulu) try { voulu = localStorage.getItem('ncc2-active:' + config.entity); } catch (e) { /* stockage indisponible */ }
      this._i = Math.max(0, this._L.findIndex(c => c.entity === voulu));
      this._pend ??= new Map(); this._caps ??= {}; this._dern ??= {};
      this._demo = MODES[config.demo] ? config.demo : '';
      if (this._demo !== this._demoAv) { this._pend.clear(); this._demoAv = this._demo; }
      const q = config.flow_quality, leger = q === 'light' || (q !== 'full' && IS_LOW_POWER), sans = config.show_wind === false || q === 'off';
      const qual = sans ? 'off' : leger ? 'light' : 'full';
      if (qual !== this._qual) { this._qual = qual; this._jeterAir(); this._essais = 0; }
      if (!this._e) this._batir();
      this._appliquer(); this._sig = this._tabSig = this._vu = null;
      if (this.isConnected) this._brancher();
      if (this._hass) this._maj();
    }

    set hass(h) {
      const v = this._hass; this._hass = h;
      const langue = _setLang(h, this);
      if (langue) { this._sig = this._tabSig = this._vu = null; }
      if (!this._L) return;
      if (v && !langue && !this._sales && this._suivis && this._suivis.every(id => v.states[id] === h.states[id]) && v.entities === h.entities) return;
      this._sales = true;
      this._rafH ||= requestAnimationFrame(() => { this._rafH = 0; if (this._sales) this._maj(); });
    }

    connectedCallback() { if (!this._e) return; if (this._essais < 9) this._essais = 0; this._brancher(); if (this._hass) this._maj(); this._reveil(); }
    disconnectedCallback() { this._cleanup(); this._jeterAir(); }
    _cleanup() {
      this._vider();
      cancelAnimationFrame(this._raf); cancelAnimationFrame(this._rafH); this._raf = this._rafH = 0;
      clearTimeout(this._jt); this._e?.card.classList.remove('hit', 'big');
      this._ro?.disconnect(); this._io?.disconnect(); this._ro = this._io = null; this._glisse = null;
    }

    getGridOptions() { return { columns: 12, min_columns: 6 }; }
    getCardSize() { return 5; }
    static getConfigElement() { return document.createElement('neon-climate-card-v2-editor'); }
    static getStubConfig(hass, ids) {
      const e = (ids || []).find(x => x.startsWith('climate.')) || Object.keys(hass?.states || {}).find(x => x.startsWith('climate.')) || 'climate.living_room';
      return { entity: e, header: { title: 'Climate', icon: 'mdi:heat-pump', glow: true } };
    }

    /* ── structure ── */
    _batir() {
      const sr = this.shadowRoot, tete = [...sr.children].find(n => n.localName === 'card-mod') || null;
      for (const n of [...sr.childNodes]) if (n !== tete) n.remove();
      const st = document.createElement('style'); st.textContent = CSS;
      const st2 = this._stHdr = document.createElement('style');
      const card = document.createElement('ha-card'); card.innerHTML = GABARIT;
      for (const n of [st, st2, card]) sr.insertBefore(n, tete);
      const q = s => card.querySelector(s);
      this._e = { card, hd: q('.nhd'), tabs: q('.tabs'), pw: q('.pw'), fit: q('.fit'), stage: q('.stage'), fins: q('.fins i'), flap: q('.flap'), cv: q('canvas'), glass: q('.glass'),
        cl: q('.cell.l'), cr: q('.cell.r'), room: q('.cell.l u span'), hum: q('.cell.r u span'), sp: q('.sp'), int: q('.sp span'), dec: q('.sp sup'), msg: q('.msg'),
        tk: q('.tk'), gap: q('.gap'), rm: q('.rm'), cur: q('.cur'), moins: q('[data-k=minus]'), plus: q('[data-k=plus]'), dock: q('.dock') };
      Object.assign(this, { _flap: 0, _on: 0, _t1: 0, _t2: 0, _vol: 4, _cot: 3, _vis: true, _air: null, _essais: 0, _ray: {} });
      this._mq = matchMedia('(prefers-reduced-motion:reduce)');
      this._ecoutes();
    }
    _ecoutes() {
      const { card, tabs, glass, stage } = this._e;
      card.addEventListener('click', ev => {
        if (this._avale) { this._avale = false; return; }
        const o = ev.target.closest('[data-i]'); if (o) return this._choisir(+o.dataset.i);
        const b = ev.target.closest('[data-k]'); if (b) return this._agir(b.dataset.k);
        const m = ev.target.closest('[data-mi]'); if (m) { ev.stopPropagation(); this._info(m.dataset.mi); }
      });
      tabs.addEventListener('scroll', () => this._bords(), { passive: true });
      tabs.addEventListener('keydown', ev => {
        const s = { ArrowRight: 1, ArrowLeft: -1 }[ev.key], n = this._L.length;
        if (s && n > 1) { ev.preventDefault(); this._choisir((this._i + s + n) % n); tabs.querySelector(`[data-i="${this._i}"]`)?.focus(); }
      });
      /* capture seulement après 6 px : un simple appui reste un clic, un geste vertical reste un défilement */
      glass.addEventListener('pointerdown', ev => { this._avale = false; const s = this._s; if (s && s.ok && s.sp != null && ev.isPrimary && ev.button === 0) this._glisse = { x: ev.clientX, id: ev.pointerId, c: this._L[this._i], v: null }; });
      glass.addEventListener('pointermove', ev => {
        const g = this._glisse; if (!g || ev.pointerId !== g.id) return;
        /* bouton relâché hors de la vitre avant la capture : aucun pointerup reçu, le geste est fini */
        if (!ev.buttons) { this._glisse = null; this._peindre(); return; }
        if (!g.actif) { if (Math.abs(ev.clientX - g.x) <= 6) return; g.actif = true; glass.setPointerCapture(g.id); }
        const r = stage.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, { lo, hi } = this._o;
        const v = this._cran(lo + (cl(x, X0, X1) - X0) / (X1 - X0) * (hi - lo));
        if (v !== g.v) { g.v = v; this._peindre(); }
      });
      const fin = garde => ev => {
        const g = this._glisse; if (!g || ev.pointerId !== g.id) return; this._glisse = null;
        if (!g.actif) return;
        this._avale = garde; if (garde) setTimeout(() => { this._avale = false; }, 60);
        if (garde && g.v != null) this._consigne(g.v, 0); else this._peindre();
      };
      glass.addEventListener('pointerup', fin(true)); glass.addEventListener('pointercancel', fin(false));
      glass.addEventListener('keydown', ev => {
        const m = ev.target.closest('.cell'); if (m) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); this._info(m.dataset.mi); } return; }
        const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
        if (s) { ev.preventDefault(); this._pas(s); } else if (ev.key === 'Enter') this._info('climate');
      });
    }
    _brancher() {
      if (!this._e || this._ro) return;
      this._ro = new ResizeObserver(() => { this._ajuster(); }); this._ro.observe(this._e.card); this._ro.observe(this._e.tabs);
      this._io = new IntersectionObserver(l => { this._vis = l[l.length - 1].isIntersecting; if (this._vis) this._reveil(); }); this._io.observe(this);
      this._ajuster();
    }
    _ajuster() {
      const { fit, stage } = this._e, w = fit.clientWidth; if (!w) return;
      const k = w / W; stage.style.transform = Math.abs(k - 1) > .004 ? `scale(${k})` : ''; fit.style.height = H * k + 'px';
      this._centrer(); this._bords();
    }

    /* ── ce qui vient de la config ── */
    _couleur(cle, d) { return _nccColor(this._config[cle], d); }
    _appliquer() {
      const { card, hd } = this._e, c = this._config, h = this._hdr;
      card.className = `card sk-tokyo sk-hack ${c.tab_style === 'rail' ? 'rail' : 'ong'} ${c.tab_content === 'name' ? 'cnom' : 'ctemp'}${this._hdrOn ? '' : ' nohd'}`;
      this.toggleAttribute('data-hdr-hide', !this._hdrOn);
      for (const k of ['heat', 'cool', 'off']) card.style.setProperty('--k-' + k, this._couleur(MODES[k][1], MODES[k][2]));
      card.style.setProperty('--pic', this._couleur('color_sensors', AUTRES.color_sensors)); card.style.setProperty('--reg', this._couleur('color_setpoint', AUTRES.color_setpoint));
      this._teintes = {};
      hd.textContent = '';
      if (this._hdrOn && h.icon) { const w = document.createElement('span'), i = document.createElement('ha-icon'); w.className = 'nmc-icon-wrap'; i.setAttribute('icon', String(h.icon)); w.append(i); hd.append(w); }
      if (this._hdrOn && h.title) { const t = document.createElement('span'); t.className = 'nmc-title hdr-title'; t.textContent = String(h.title); hd.append(t); }
      this._stHdr.textContent = this._cssHeader(h);
    }
    _cssHeader(h) {
      const nu = v => /^\s*-?[\d.]+\s*$/.test(String(v)), px = (v, d) => v == null || v === '' ? d : nu(v) ? parseFloat(v) + 'px' : String(v);
      const taille = px(h.title_size, '18px'), coul = h.color || 'var(--ha-card-header-color, var(--primary-text-color))', gc = h.glow_color || 'var(--primary-color, #00E8FF)', g = parseFloat(h.glow_size), gs = g >= 0 ? g : 14;
      const couches = [[.2, '#fff'], [.4, gc], [.8, gc], [1, gc]].map(([k, c]) => `0 0 ${Math.round(gs * k)}px ${c}`);
      /* les drop-shadow s'enchaînent (chacun reprend le précédent) : deux suffisent là où text-shadow en veut quatre */
      const ombre = h.title_shadow || (h.glow && gs > 0 ? couches.join(',') : 'none');
      /* champ vide = comme le titre ; une valeur propre à l'icône l'emporte, même si le titre n'a pas de glow */
      const it = parseFloat(h.icon_glow_size), is = it >= 0 ? it : gs, ic = h.icon_glow_color || gc, ig = is > 0 && (h.glow || it > 0 || h.icon_glow_color);
      const police = h.font ? `'${h.font}', var(--primary-font-family, 'Rajdhani', 'Share Tech Mono', sans-serif)` : "var(--primary-font-family, 'Rajdhani', 'Share Tech Mono', sans-serif)";
      const vacille = h.flicker ? `animation:nmc-flicker ${(3.5 + Math.random() * 2).toFixed(2)}s ease-in-out infinite ${(-Math.random() * 2).toFixed(2)}s;` : '';
      const degr = h.gradient ? `background:linear-gradient(90deg,${h.gradient_from || 'var(--primary-color, #00E8FF)'},${h.gradient_to || 'var(--accent-color, #FF50A0)'});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;` : '';
      return `:host([data-hdr-hide]) .nhd,:host([data-hdr-hide]) .main-div{display:none}
.nmc-title{font-family:${police};font-size:${taille};font-weight:${h.font_weight || 600};letter-spacing:${px(h.letter_spacing, '0.02em')};text-transform:${h.uppercase === false ? 'none' : 'uppercase'};font-style:${h.italic ? 'italic' : 'normal'};color:${coul};${degr}text-shadow:${ombre};${vacille}}
.nmc-icon-wrap{color:${h.icon_color || coul};--mdc-icon-size:${px(h.icon_size, `calc(${taille} * 1.2)`)};width:var(--mdc-icon-size);height:var(--mdc-icon-size);${ig ? `--lueur:drop-shadow(0 0 ${Math.round(is * .15)}px #fff) drop-shadow(0 0 ${Math.round(is * .5)}px ${ic});filter:var(--lueur);` : ''}${vacille}}`;
    }

    /* ── lecture de l'état ── */
    _select(id, table, requis, force) {
      const h = this._hass, bon = e => { const o = h.states[e]?.attributes?.options; if (!Array.isArray(o)) return null; const n = o.map(norm); return n.filter(x => table[x]).length >= 3 && requis(n) ? o : null; };
      if (force) { const o = h.states[force]?.attributes?.options; return Array.isArray(o) ? { id: force, o } : null; }
      const dev = h.entities?.[id]?.device_id; if (!dev) return null;
      for (const e in h.entities) if (e.startsWith('select.') && h.entities[e].device_id === dev) { const o = bon(e); if (o) return { id: e, o }; }
      return null;
    }
    /* capacités déclarées ; une entité indisponible garde les dernières connues */
    _capacites(c) {
      const a = this._hass.states[c.entity]?.attributes || {}, vu = this._caps[c.entity];
      if (!Array.isArray(a.hvac_modes) && vu) return vu;
      const sv = this._select(c.entity, CRANS, n => n.includes('top') || n.includes('bottom') || n.includes('1_up') || n.includes('fully_open'), c.v), sh = this._select(c.entity, COTES, n => n.includes('left') || n.includes('leftmost'), c.h);
      const connu = Array.isArray(a.hvac_modes), fans = connu && Array.isArray(a.fan_modes) ? a.fan_modes.map(String) : [];
      const o = { modes: ORDRE.filter(k => (a.hvac_modes || []).includes(k)), fans, vit: fans.filter(f => !auto(f)), lo: num(a.min_temp) ?? 16, hi: num(a.max_temp) ?? 30, pas: num(a.target_temp_step) || .5, sv, sh,
        volets: !connu ? [] : volet(sv?.id, sv?.o, a.swing_modes, 'set_swing_mode', 'swing_mode', CRANS, BALAIE, c.entity), cotes: !connu ? [] : volet(sh?.id, sh?.o, a.swing_horizontal_modes, 'set_swing_horizontal_mode', 'swing_horizontal_mode', COTES, BALAIE_H, c.entity), marche: !!((num(a.supported_features) || 0) & 256) };
      if (!(o.hi > o.lo)) o.hi = o.lo + 14;
      o.cle = JSON.stringify([o.modes, fans, o.volets, o.cotes, o.lo, o.hi, o.pas]);
      if (connu) this._caps[c.entity] = o;
      return o;
    }
    _axe(sel, swing, table, sweeps) {
      const v = sel && this._hass.states[sel.id]?.state, n = v && !VIDE.includes(v) ? norm(v) : null, w = swing == null ? null : norm(swing);
      if (n != null && table[n]) return table[n];
      if (n != null && sweeps.includes(n)) return 0;
      if (n == null || !FIXE.includes(n)) { if (w != null && table[w]) return table[w]; if (w != null && sweeps.includes(w)) return 0; }
      return 3;
    }
    _etat(c) {
      const h = this._hass, st = h.states[c.entity], a = st?.attributes || {}, o = this._capacites(c), val = id => num(h.states[id]?.state), p = f => this._pend.get(c.entity + '|' + f);
      const s = { ok: !!st && !VIDE.includes(st.state), la: !!st, o, nom: c.name ?? (a.friendly_name || c.entity.split('.').pop()), lib: c.name || a.friendly_name || c.entity.split('.').pop() };
      const brut = { mode: s.ok ? st.state : 'off', fan: a.fan_mode == null ? '' : String(a.fan_mode), sw: this._axe(o.sv, a.swing_mode, CRANS, BALAIE), sh: this._axe(o.sh, a.swing_horizontal_mode, COTES, BALAIE_H), sp: num(a.temperature) };
      const bas = num(a.target_temp_low), haut = num(a.target_temp_high);
      s.duo = brut.sp == null && bas != null && haut != null && haut >= bas; s.ecart = s.duo ? haut - bas : 0; if (s.duo) brut.sp = (bas + haut) / 2;
      if (this._demo) { s.ok = s.la = true; brut.mode = this._demo; brut.sp ??= 21; }
      if (!MODES[brut.mode]) brut.mode = 'off';
      s.brut = brut;
      for (const f in brut) { const x = p(f); s[f] = x ? x.v : brut[f]; }
      if (this._glisse?.c === c && this._glisse.v != null) s.sp = this._glisse.v;
      s.room = (c.temp ? val(c.temp) : null) ?? num(a.current_temperature); s.hum = (c.hum ? val(c.hum) : null) ?? num(a.current_humidity);
      if (s.mode !== 'off') this._dern[c.entity] = s.mode;
      s.last = this._dern[c.entity];
      const k = s.mode === 'off' ? s.last : s.mode, act = a.hvac_action;
      s.reel = k === 'heat_cool' || k === 'auto' ? (act === 'heating' ? 'heat' : act === 'cooling' ? 'cool' : s.room == null || s.sp == null || s.sp >= s.room ? 'heat' : 'cool') : k || 'off';
      let w = c.pow ? val(c.pow) : null; if (w != null && /^kw$/i.test(h.states[c.pow].attributes?.unit_of_measurement || '')) w *= 1000;
      s.souffle = s.ok && s.mode !== 'off' && (this._demo ? true : w != null ? w >= c.seuil : act ? !['idle', 'off'].includes(act) : true);
      return s;
    }

    _maj() {
      this._sales = false; if (!this._hass || !this._e) return;
      const now = Date.now();
      for (const [cle, p] of [...this._pend]) if (p.envoi && !p.minuteur) {   // confirmée par HA, ou sans réponse
        const c = this._L.find(x => x.entity === p.c.entity); if (!c || now > p.fin) { this._pend.delete(cle); continue; }
        this._pend.delete(cle); const b = this._etat(c).brut[p.f]; if (b !== p.v) this._pend.set(cle, p);
      }
      const suivis = new Set();
      for (const c of this._L) { const o = this._capacites(c); for (const x of [c.entity, c.temp, c.hum, c.pow, o.sv?.id, o.sh?.id, c.v, c.h]) if (x) suivis.add(x); }
      this._suivis = [...suivis]; this._peindre();
    }

    /* ── commandes : affichées tout de suite, envoyées après une courte pause, liées à la clim du geste ── */
    _haptic(t) { this.dispatchEvent(new CustomEvent('haptic', { detail: t, bubbles: true, composed: true })); }
    _prevoir(f, v, calls, ms) {
      const c = this._L[this._i], cle = c.entity + '|' + f, avant = this._pend.get(cle);
      clearTimeout(avant?.minuteur); this._haptic('light');
      const p = { c, f, v, calls, envoi: false, deja: !!avant && (avant.envoi || avant.deja) };
      this._pend.set(cle, p);
      if (!this._demo) { if (ms) p.minuteur = setTimeout(() => this._envoyer(cle, p), ms); else this._envoyer(cle, p); }
      this._peindre();
    }
    _envoyer(cle, p) {
      clearTimeout(p.minuteur); p.minuteur = 0;
      if (this._pend.get(cle) !== p) return;
      /* revenu à la valeur de départ avant tout envoi : rien à demander */
      if (!p.deja) { this._pend.delete(cle); const b = this._etat(p.c).brut[p.f]; if (b === p.v) return; this._pend.set(cle, p); }
      p.envoi = true; p.fin = Date.now() + 10000;
      const rate = () => { if (this._pend.get(cle) === p) { this._pend.delete(cle); this._haptic('failure'); this._maj(); } };
      (async () => { for (const [d, s, data] of p.calls) await this._hass.callService(d, s, data); })().catch(rate);
      setTimeout(() => { if (this._pend.get(cle) === p) { this._pend.delete(cle); if (this.isConnected) this._maj(); } }, 10100);
    }
    _vider() { if (this._pend && !this._demo) for (const [cle, p] of [...this._pend]) if (p.minuteur) this._envoyer(cle, p); }
    /* consigne calée sur le pas ; avec deux consignes, c'est leur milieu qui se déplace */
    _cran(v) { const { lo, hi, pas } = this._o, d = (this._s?.ecart || 0) / 2, b = cl(Math.round((v - d) / pas) * pas, lo, hi - 2 * d); return +(b + d).toFixed(3); }
    _pas(n) { const s = this._s; if (s?.ok && s.sp != null) this._consigne(this._cran(s.sp + n * this._o.pas), 600); }
    _consigne(v, ms) {
      const s = this._s, id = this._L[this._i].entity; if (v === s.sp && !this._pend.has(id + '|sp') && v === s.brut.sp) return this._peindre();
      const d = s.ecart / 2, r = x => +x.toFixed(2);
      this._prevoir('sp', v, [['climate', 'set_temperature', { entity_id: id, ...(s.duo ? { target_temp_low: r(v - d), target_temp_high: r(v + d) } : { temperature: r(v) }) }]], ms);
    }
    _agir(k) {
      const s = this._s, o = this._o, id = this._L[this._i].entity; if (!s?.ok) return;
      const mode = m => ['climate', 'set_hvac_mode', { entity_id: id, hvac_mode: m }];
      if (k === 'plus' || k === 'minus') return this._pas(k === 'plus' ? 1 : -1);
      if (k === 'fan') { const f = o.fans[(o.fans.indexOf(s.fan) + 1) % o.fans.length]; return this._prevoir('fan', f, [['climate', 'set_fan_mode', { entity_id: id, fan_mode: f }]], 450); }
      if (k === 'swing' || k === 'cote') { const V = k === 'swing' ? o.volets : o.cotes, f = k === 'swing' ? 'sw' : 'sh', e = V[(V.findIndex(x => x.c === s[f]) + 1) % V.length]; return this._prevoir(f, e.c, e.calls, 450); }
      if (k === 'off') {
        if (s.mode !== 'off') return this._prevoir('mode', 'off', [mode('off')], 0);
        const m = o.modes.includes(s.last) ? s.last : null;
        if (m || !o.marche) { const x = m || o.modes[0]; if (x) this._prevoir('mode', x, [mode(x)], 0); return; }
        this._haptic('light'); if (!this._demo) Promise.resolve(this._hass.callService('climate', 'turn_on', { entity_id: id })).catch(() => this._haptic('failure'));
        return;
      }
      if (MODES[k] && k !== s.mode) this._prevoir('mode', k, [mode(k)], 0);
    }
    _info(quoi) {
      const c = this._L[this._i], id = quoi === 'room' ? c.temp || c.entity : quoi === 'hum' ? c.hum || c.entity : c.entity;
      this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
    }
    _choisir(i) {
      if (i === this._i || !this._L[i]) return; this._i = i; this._glisse = null;
      try { localStorage.setItem('ncc2-active:' + this._L[0].entity, this._L[i].entity); } catch (e) { /* stockage indisponible */ }
      this._vu = null; this._peindre(); this._jam(true, true); this._centrer('smooth');
    }

    /* ── affichage ── */
    _onglets(S) {
      const { tabs } = this._e, L = this._L, sig = JSON.stringify(L.map((c, i) => [S[i].nom, S[i].lib, c.icon])); if (sig === this._tabSig) return; this._tabSig = sig;
      tabs.textContent = ''; tabs.classList.toggle('serre', L.length > 3); tabs.setAttribute('aria-label', _t('Climatiseur'));
      if (L.length < 2) { tabs.removeAttribute('role'); const s = document.createElement('span'); s.textContent = S[0].nom; tabs.append(s); return; }
      tabs.setAttribute('role', 'tablist');
      L.forEach((c, i) => {
        const b = document.createElement('button'), em = document.createElement('em'), t = document.createElement('i'), logo = c.icon ? null : LOGOS.find(([re]) => re.test((S[i].lib + ' ' + c.entity).toLowerCase()));
        b.setAttribute('role', 'tab'); b.dataset.i = i; b.title = S[i].lib; em.textContent = S[i].nom;
        if (logo) b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${logo[1]}"/></svg>`;
        else { const ic = document.createElement('ha-icon'); ic.setAttribute('icon', c.icon || 'mdi:air-conditioner'); b.append(ic); }
        if (S[i].nom) b.append(em);
        b.append(t); tabs.append(b);
      });
      this._ajuster();
    }
    _bords() { const T = this._e.tabs, m = T.scrollWidth - T.clientWidth; T.classList.toggle('plusg', T.scrollLeft > 2); T.classList.toggle('plusd', T.scrollLeft < m - 2); }
    _centrer(behavior = 'auto') { const T = this._e.tabs, b = T.querySelector(`[data-i="${this._i}"]`); if (b) T.scrollTo({ left: b.offsetLeft - (T.clientWidth - b.offsetWidth) / 2, behavior }); }
    _at(v) { const { lo, hi } = this._o; return X0 + (X1 - X0) * (cl(v, lo, hi) - lo) / (hi - lo); }
    /* graduations et touches : refaites seulement si les capacités changent */
    _monter() {
      const o = this._o, e = this._e, sig = this._i + o.cle; if (sig === this._sig) return; this._sig = sig; this._ic = {}; this._ray = {};
      /* des bornes aberrantes ne doivent ni multiplier les traits ni bloquer la boucle : 61 au plus */
      const ampl = o.hi - o.lo, p = ampl > 24 ? Math.max(1, Math.ceil(ampl / 60)) : .5, n = Math.floor(ampl / p + 1e-6); let tk = '';
      for (let i = 0, v = o.lo; i <= n; v = o.lo + ++i * p) tk += `<path d="M${this._at(v).toFixed(2)} ${v % 1 === 0 ? 64 : 66}V70"/>`;
      e.tk.innerHTML = tk; this._tk = [...e.tk.children].map((el, i) => [o.lo + i * p, el]);
      e.glass.setAttribute('aria-valuemin', o.lo); e.glass.setAttribute('aria-valuemax', o.hi); e.glass.setAttribute('aria-label', _t('Consigne'));
      e.plus.setAttribute('aria-label', _t('Augmenter la consigne')); e.moins.setAttribute('aria-label', _t('Baisser la consigne'));
      e.dock.textContent = ''; this._b = {};
      for (const k of [...o.modes, ...[['fan', o.fans], ['swing', o.volets], ['cote', o.cotes]].filter(x => x[1].length > 1).map(x => x[0])]) {
        const b = this._b[k] = document.createElement('button'); b.dataset.k = k;
        b.style.setProperty('--k', MODES[k] ? this._couleur(MODES[k][1], MODES[k][2]) : this._couleur(TOUCHES[k], AUTRES[TOUCHES[k]]));
        b.style.setProperty('--fd', (4.5 + Math.random() * 4).toFixed(2) + 's'); b.style.setProperty('--fl', '-' + (Math.random() * 9).toFixed(2) + 's');
        if (MODES[k]) { b.innerHTML = ico(k); b.setAttribute('aria-label', _t(MODES[k][0])); }
        e.dock.append(b);
      }
    }
    _peindre() {
      if (!this._hass || !this._e) return;
      const e = this._e, S = this._L.map(c => this._etat(c)), s = this._s = S[this._i], o = this._o = s.o, off = s.mode === 'off', mcoul = m => this._couleur(MODES[m][1], MODES[m][2]);
      this._onglets(S); this._monter();
      e.card.style.setProperty('--c', mcoul(s.reel)); e.card.classList.toggle('off', off); e.card.classList.toggle('absente', !s.ok);
      e.msg.textContent = s.ok ? '' : _t(s.la ? 'Indisponible' : 'Entité introuvable');
      if (this._L.length > 1) e.tabs.querySelectorAll('[data-i]').forEach((b, i) => {
        const c = S[i], choisi = i === this._i; b.setAttribute('aria-selected', choisi); b.tabIndex = choisi ? 0 : -1; b.lastChild.textContent = c.room == null ? '-' : fr(c.room) + '°';
        b.classList.toggle('eteinte', c.mode === 'off'); b.style.setProperty('--e', mcoul(c.reel)); b.setAttribute('aria-label', c.lib + ', ' + _t(c.ok ? MODES[c.mode][0] : 'Indisponible').toLowerCase());
      });
      e.cl.classList.toggle('vide', s.room == null); if (s.room != null) { e.room.textContent = fr(s.room); e.cl.setAttribute('aria-label', _t('Température de la pièce') + ' : ' + fr(s.room) + '°'); }
      e.cr.classList.toggle('vide', s.hum == null); if (s.hum != null) { e.hum.textContent = Math.round(s.hum); e.cr.setAttribute('aria-label', _t('Humidité de la pièce') + ' : ' + Math.round(s.hum) + ' %'); }
      const nul = s.sp == null, d = s.ecart / 2, plage = d > 0;   // deux consignes égales s'affichent comme une seule
      let ent = '-', dec = '';
      const court = v => fr(v, Math.abs(v % 1) < .05 ? 0 : 1);
      if (plage) { ent = court(s.sp - d) + '-' + court(s.sp + d); dec = '°'; }
      else if (!nul) { const r = Math.round(s.sp * 10), f = Math.floor(r / 10); ent = String(f); dec = r % 10 ? (_lang === 'fr' ? ',' : '.') + r % 10 + '°' : '°'; }
      e.sp.classList.toggle('duo', plage); e.int.textContent = ent; e.sp.dataset.t = ent; e.dec.textContent = dec; e.plus.disabled = e.moins.disabled = nul;
      if (nul) { e.glass.removeAttribute('aria-valuenow'); e.glass.removeAttribute('aria-valuetext'); } else { e.glass.setAttribute('aria-valuenow', s.sp); e.glass.setAttribute('aria-valuetext', (plage ? ent : fr(s.sp)) + ' ' + _t('degrés')); }
      const bornes = plage ? [s.sp - d, s.sp + d] : nul || s.room == null ? null : [Math.min(s.room, s.sp), Math.max(s.room, s.sp)];
      for (const [v, el] of this._tk) el.classList.toggle('on', !!bornes && v >= bornes[0] && v <= bornes[1]);
      e.gap.setAttribute('d', bornes ? `M${this._at(bornes[0])} 72.500H${this._at(bornes[1])}` : 'M0 0'); e.rm.setAttribute('d', s.room == null ? 'M0 0' : `M${this._at(s.room)} 61l-3-4h6z`);
      e.cur.setAttribute('d', nul ? 'M0 0' : (plage ? bornes : [s.sp]).map(v => `M${this._at(v)} 58V74`).join('')); e.cur.style.display = nul ? 'none' : '';
      e.pw.setAttribute('aria-pressed', !off); e.pw.setAttribute('aria-label', _t(off ? 'Allumer' : 'Éteindre') + ' ' + s.lib);
      for (const k of o.modes) this._b[k].setAttribute('aria-pressed', k === s.mode);
      this._touches(s, o, off);
      /* le parasite suit un geste ou un réglage, jamais une mesure */
      const vu = JSON.stringify([s.mode, s.sp, s.fan, s.sw, s.sh, s.ok]), av = this._vu && JSON.parse(this._vu);
      if (av && vu !== this._vu && av[5] && s.ok) this._jam(av[0] !== s.mode);
      if (av && av[3] !== s.sw && !s.sw) this._t1 = Math.acos(cl((3 - this._vol) / 2, -1, 1)) / .85;
      if (av && av[4] !== s.sh && !s.sh) this._t2 = Math.acos(cl((3 - this._cot) / 2, -1, 1)) / .6;
      if (vu !== this._vu || this._soufflait !== s.souffle) { this._vu = vu; this._soufflait = s.souffle; this._n = 0; this._reveil(); }
    }
    _touches(s, o, off) {
      const change = (k, sig) => this._b[k] && this._ic[k] !== sig && (this._ic[k] = sig, true);
      if (this._b.fan) {
        const a = auto(s.fan), n = a ? 3 : Math.max(1, Math.round((o.vit.indexOf(s.fan) + 1) * 3 / (o.vit.length || 1)));
        this._b.fan.setAttribute('aria-label', _t('Vitesse') + ' : ' + s.fan);
        if (change('fan', a + '|' + n)) this._b.fan.innerHTML = `<svg viewBox="0 0 24 24" class="bars${a ? ' auto' : ''}" aria-hidden="true">${[1, 2, 3].map(j => `<rect x="${j * 7 - 4}" y="${21 - j * 5.8}" width="4.400" height="${j * 5.8}" rx="1.200" class="${j <= n ? 'on' : ''}"/>`).join('')}${a ? '<path class="a" d="M2.500 10.500L6 2l3.500 8.500M3.800 7.700h4.400"/>' : ''}</svg>`;
      }
      for (const k of ['swing', 'cote']) {
        const b = this._b[k]; if (!b) continue;
        const V = k === 'swing', c = V ? s.sw : s.sh, S = !c, ang = V ? elev : biais, ox = V ? 4 : 12, L = V ? 19 : 16;
        b.setAttribute('aria-label', V ? _t('Volet') + ' : ' + (off ? _t('fermé') : S ? _t('balayage') : _t('cran') + ' ' + c) : _t('Côté') + ' : ' + _t(S ? 'balayage' : ['', 'tout à gauche', 'gauche', 'milieu', 'droite', 'tout à droite'][c]));
        if (!change(k, '' + S)) continue;
        const pt = (d, r) => { const t = d * Math.PI / 180; return (ox + r * Math.cos(t)).toFixed(1) + ' ' + (3.5 + r * Math.sin(t)).toFixed(1); }, [a, z] = V ? [8, 88] : [44, 136];
        b.innerHTML = `<svg viewBox="0 0 24 24" class="rays" aria-hidden="true">${S ? `<path class="bal" d="M${ox + 5} 3.500H${ox + 13}"/>` : [1, 2, 3, 4, 5].map(j => `<path class="r" d="M${pt(ang(j), 5.5)}L${pt(ang(j), L)}"/>`).join('')}<circle cx="${ox}" cy="3.500" r="2"/>${S ? `<path class="arc" d="M${pt(a, 17.5)}A17.5 17.5 0 0 1 ${pt(z, 17.5)}M${pt(a + 12, 15)}L${pt(a, 17.5)}L${pt(a + 9, 20.5)}M${pt(z - 12, 15)}L${pt(z, 17.5)}L${pt(z - 9, 20.5)}"/>` : ''}</svg>`;
        this._ray[k] = { bal: b.querySelector('.bal'), r: [...b.querySelectorAll('.r')] };
      }
      if (s.sw) this._vol = s.sw; if (s.sh) this._cot = s.sh; this._rayons(off);
    }
    _rayons(off) {
      for (const [k, v, ang, o] of [['swing', this._vol, elev, '4 3.500'], ['cote', this._cot, biais, '12 3.500']]) {
        const x = this._ray[k]; if (!x) continue;
        if (x.bal) x.bal.setAttribute('transform', `rotate(${ang(v).toFixed(1)} ${o})`);
        else x.r.forEach((p, i) => p.style.setProperty('--r', off ? 0 : cl(1.15 - Math.abs(i + 1 - v), 0, 1).toFixed(2)));
      }
    }
    _jam(big, fort) {
      if (this._still || (this._s?.mode === 'off' && !fort && !big)) return;
      const L = this._e.card.classList; if (big) L.add('big'); if (L.contains('hit') && !big) return;
      L.add('hit'); clearTimeout(this._jt); this._jt = setTimeout(() => L.remove('hit', 'big'), big ? 620 : 260);
    }

    /* ── souffle ── */
    _jeterAir() {
      if (!this._e) return;
      const vieux = this._e.cv, neuf = document.createElement('canvas');
      this._air?.destroy(); this._air = null;
      /* un contexte rendu ne se rouvre pas : canvas neuf, à la même place (devant la lame, derrière l'écran) */
      vieux.replaceWith(neuf); this._e.cv = neuf;
    }
    _ouvrirAir() {
      if (this._air || this._qual === 'off' || this._essais > 2) return;
      this._tenue = 0; this._n = 0;
      const cv = this._e.cv, leger = this._qual === 'light', r = leger ? 1.25 : cl(devicePixelRatio || 1, 1.25, 1.75);
      cv.width = Math.round(W * r); cv.height = Math.round(H * r);
      cv.addEventListener('webglcontextlost', ev => { if (ev.target !== this._e.cv) return; ev.preventDefault(); this._air = null; this._essais++; this._jeterAir(); this._reveil(); });
      try { this._air = new Air(cv, { top: TOP / H, slot: [33 / W, 380 / W], ...(leger ? { simH: 96, dyeH: 300, passes: 18, dtMax: 1 / 20 } : {}) }); }
      catch (err) {
        this._essais = 9; console.warn('neon-climate-card-v2: airflow disabled,', err.message);
        (cv.getContext('webgl2') || cv.getContext('webgl'))?.getExtension('WEBGL_lose_context')?.loseContext(); this._jeterAir();
      }
    }
    /* couleur calculée → sRGB 0-1 ; oklch, lab… n'ont pas de composantes rouge/vert/bleu : un pixel de canvas les convertit */
    _srgb(s) {
      const m = s.match(/[\d.]+/g); if (!m) return null;
      if (/^rgb|^color\(srgb /.test(s)) return m.slice(0, 3).map(x => x / (s.startsWith('rgb') ? 255 : 1));
      const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); if (!x) return null;
      x.fillStyle = s; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255);
    }
    /* teinte du flux : réglée à l'œil pour les couleurs par défaut, dérivée de la couleur choisie sinon */
    _rgb(k) {
      const M = MODES[k]; if (!this._config[M[1]]) return M[3];
      return this._teintes[k] ??= (() => { const d = document.createElement('i'); d.style.color = this._couleur(M[1], M[2]); this._e.card.append(d); const s = getComputedStyle(d).color; d.remove(); const m = this._srgb(s); return m ? m.map(x => Math.pow(cl(x, 0, 1), 1.4)) : M[3]; })();
    }
    get _still() { return this._mq.matches; }
    _reveil() { if (!this._raf && this.isConnected && this._vis && this._s && this._e) { this._ta = 0; this._raf = requestAnimationFrame(t => this._boucle(t)); } }
    _boucle(t) {
      this._raf = 0; if (!this._vis || !this.isConnected) return;
      const mini = IS_LOW_POWER ? 38 : 15;
      if (!this._ta || t - this._ta >= mini) {
        const dt = this._ta ? Math.min((t - this._ta) / 1000, .1) : .016; this._ta = t; this._n++;
        if (!this._image(dt) || (this._still && this._n > 200)) return;
      }
      this._raf = requestAnimationFrame(x => this._boucle(x));
    }
    /* une image ; rend faux quand plus rien ne bouge */
    _image(dt) {
      const fixe = this._still, s = this._s, e = this._e, on = s.ok && s.mode !== 'off', m = MODES[s.reel], f = s.fan || 'medium';
      this._t1 += dt; this._t2 += dt;
      /* automatique : la force respire ; balayage : le volet va et vient, la lame et l'air avec lui */
      const v = force(this._o.vit, f) * (auto(f) && !fixe ? 1 + .42 * Math.sin(this._t1 * .8) : 1), bal = on && !fixe && !(s.sw && s.sh);
      this._vol = s.sw || (fixe ? 3 : 3 - 2 * Math.cos(this._t1 * .85)); this._cot = s.sh || (fixe ? 3 : 3 - 2 * Math.cos(this._t2 * .6));
      if (bal || fixe) this._rayons(!on);
      const cote = (this._cot - 3) * 20; e.fins.style.transform = `skewX(${(cote * 1.1).toFixed(1)}deg)`;
      /* 0 = lame fermée, 90 = pointée vers la pièce, 180 = pendante ; à l'arrêt le souffle tombe d'abord, la lame ferme ensuite */
      const but = on ? 90 + elev(this._vol) : this._on > .3 && !fixe ? this._flap : 0, st = 130 * Math.min(dt, .05);
      this._flap += cl((but - this._flap) * .12, -st, st); if (fixe || Math.abs(but - this._flap) < .2) this._flap = but;
      const o = cl(this._flap / 90, 0, 1), a = cl(this._flap - 90, 0, 90) * Math.PI / 180, air = s.souffle && o > .8;
      e.flap.style.transform = `rotateX(${-this._flap}deg)`; e.stage.style.setProperty('--o', o.toFixed(3));
      this._on += ((air ? 1 : 0) - this._on) * (fixe ? 1 : Math.min(1, dt * 1.8));
      if (air) { this._repos = 0; this._ouvrirAir(); } else this._repos += dt;
      const calme = fixe ? !air : !(this._repos < 7);
      if (this._air && !calme) {
        /* pointée vers la pièce, on ne voit de l'air que la part qui descend, et il s'étale */
        this._air.step(dt, { on: air, speed: v * (.26 + .84 * Math.sin(a)), side: 1.5 * Math.cos(a), drift: 1.25 * Math.tan(cote * Math.PI / 180), buoy: m[4], curl: 4, ink: 1.45, fade: air ? .4 : 1.8, drag: .8, rgb: this._rgb(s.reel) });
        /* mouvement réduit : le souffle se forme sans être affiché, seule l'image finale est dessinée */
        if (!fixe || this._n > 200) { this._air.draw(); this._plein = true; }
        /* contexte stable depuis 30 s : les pertes passées ne comptent plus */
        if (this._essais && (this._tenue += dt) > 30) this._essais = 0;
      } else if (this._air && this._plein) { this._plein = false; this._air.vider(); }
      return air || !calme || bal || this._flap !== but || this._on > .3;
    }
  }

  class NeonClimateCardV2Editor extends HTMLElement {
    /* HA donne la config avant d'insérer l'éditeur : hors du document, les pastilles ne peuvent pas résoudre leur couleur */
    connectedCallback() { if (this._rendered || Object.keys(this._config).length) { this._rendered = true; this._render(); this._fillDatalists(); } }
    /* clé absente = friendly_name (le champ le montre), chaîne vide = pas de nom */
    _auto(key) { const id = this._read(key.replace(/name$/, 'entity')); return (id && this._hass?.states?.[id]?.attributes?.friendly_name) || ''; }
    _nom(key) {
      const inp = this._text(key, 'Nom affiché', 'Vide = aucun nom');
      delete inp.dataset.key; inp.dataset.nom = key; inp.value = this._read(key) ?? this._auto(key);
    }
    _noms() { this.querySelectorAll('[data-nom]').forEach(el => { if (!el.matches(':focus')) el.value = this._read(el.dataset.nom) ?? this._auto(el.dataset.nom); }); }
    /* Champ à flèches. Une valeur en em, rem ou calc() n'entre pas dans un type=number, qui l'afficherait vide : elle garde un champ texte. */
    _nombre(key, label, dflt, { pas = 1, min = 0, max, titre } = {}) {
      const inp = document.createElement('input'), base = () => typeof dflt === 'function' ? dflt() : dflt;
      inp.dataset.key = key; inp.step = pas; inp.min = min; if (max != null) inp.max = max;
      inp._show = () => {
        const v = String(this._read(key) ?? '').trim(), m = /^(-?(?:\d+\.?\d*|\.\d+))\s*(?:px)?$/.exec(v);
        inp.type = v && !m ? 'text' : 'number'; inp.value = m ? m[1] : v;
        inp.placeholder = titre ? `${base()} · ${_t('comme le titre')}` : base();
      };
      /* champ vide : les flèches partent du défaut affiché, pas de zéro */
      const amorce = () => { if (inp.type === 'number' && inp.value === '' && !inp.validity.badInput) inp.value = base(); };
      inp.addEventListener('pointerdown', ev => { if (ev.pointerType === 'mouse' && ev.offsetX > inp.offsetWidth - 28) amorce(); });
      inp.addEventListener('keydown', ev => { if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') amorce(); });
      inp.addEventListener('input', () => this._set(key, inp.value));
      inp.addEventListener('blur', () => inp._show());
      inp._show(); this._row(_t(label)).wrap.appendChild(inp); return inp;
    }
    /* em, rem et calc() : le navigateur les convertit (window.CSS : la card a sa propre constante CSS) */
    _enPx(v, dflt) {
      v = String(v ?? '').trim();
      if (/^-?[\d.]+(px)?$/.test(v)) return parseFloat(v) || dflt;
      if (!v || !window.CSS.supports('font-size', v)) return dflt;
      const s = document.createElement('span'); s.style.fontSize = v; this.appendChild(s);
      const n = parseFloat(getComputedStyle(s).fontSize); s.remove(); return n || dflt;
    }
    _clim(p, facultatif) {
      this._entity(p + 'temperature_entity', 'Entité température', 'sensor', 'temperature');
      if (facultatif) this._hint("Facultatif — sinon current_temperature de l'entité climate");
      this._entity(p + 'humidity_entity', 'Entité humidité', 'sensor', 'humidity');
      if (facultatif) this._hint("Facultatif — sinon current_humidity de l'entité climate");
      this._entity(p + 'power_entity', 'Entité puissance', 'sensor', 'power');
      if (facultatif) this._hint("Facultatif — l'air ne souffle que si puissance ≥ seuil (sinon selon le mode)");
      this._nombre(p + 'power_threshold', 'Seuil puissance (W)', 10, { pas: 5 });
      this._entity(p + 'vertical_entity', 'Sélecteur du volet', 'select');
      this._entity(p + 'horizontal_entity', 'Sélecteur du côté', 'select');
      if (facultatif) this._hint('Facultatif — trouvé tout seul sur le même appareil que la clim');
    }
    _schema() {
      this._section('Entité principale');
      this._entity('entity', 'Entité climate *', 'climate');
      this._nom('name');
      this._icon('icon', "Icône de l'onglet (mdi)");
      this._hint('Vide = devinée sur le nom (chambre, bureau, salon…)');

      this._group('En-tête', false, () => {
        const titre = 'var(--ha-card-header-color, var(--primary-text-color))', prim = 'var(--primary-color, #00E8FF)';
        const taille = () => this._enPx(this._read('header.title_size'), 18), lueur = () => { const g = parseFloat(this._read('header.glow_size')); return g >= 0 ? g : 14; };
        const herite = (cle, dflt) => () => this._read(cle) || dflt;
        this._toggle('header.enabled', 'Afficher en-tête', true);
        this._text('header.title', 'Titre', 'ex: Climatisation');
        this._icon('header.icon', 'Icône (mdi)');
        this._nombre('header.title_size', 'Taille titre', 18, { min: 1 });
        this._color('header.color', 'Couleur titre', titre);
        this._select('header.font', 'Police', [['', '— thème HA —'], ...NEON_FONTS], '');
        this._toggle('header.uppercase', 'Majuscules', true);
        this._group('Effets avancés du titre', false, () => {
          this._nombre('header.font_weight', 'Épaisseur', 600, { pas: 100, min: 100, max: 900 });
          this._nombre('header.letter_spacing', 'Espacement', () => Math.round(taille() * .2) / 10, { pas: .5, min: -20 });
          this._toggle('header.italic', 'Italique');
          this._text('header.title_shadow', 'Text-shadow', '0 0 6px ...');
          this._toggle('header.gradient', 'Titre en dégradé');
          this._color('header.gradient_from', 'Dégradé — départ', prim);
          this._color('header.gradient_to', 'Dégradé — arrivée', 'var(--accent-color, #FF50A0)');
          this._toggle('header.glow', 'Glow du titre');
          this._nombre('header.glow_size', 'Taille du glow', 14);
          this._color('header.glow_color', 'Couleur du glow', prim);
          this._toggle('header.flicker', 'Scintillement du titre');
          this._color('header.icon_color', "Couleur de l'icône", herite('header.color', titre), 'défaut : couleur du titre');
          this._nombre('header.icon_size', "Taille de l'icône", () => Math.round(taille() * 1.2), { min: 1, titre: true });
          this._nombre('header.icon_glow_size', "Taille du glow de l'icône", lueur, { titre: true });
          this._color('header.icon_glow_color', "Couleur du glow de l'icône", herite('header.glow_color', prim), 'défaut : comme le titre');
          this._hint('Mêmes réglages que la neon-entities-card. Text-shadow ci-dessus, si renseigné, remplace le glow.');
        });
      });

      this._group('Entités secondaires', false, () => this._clim('', true));

      this._group('Clims supplémentaires', false, () => {
        this._hint('Facultatif — chaque clim ajoutée devient un onglet.');
        for (let i = 0; i < 7; i++) {
          const p = `extra_climates.${i}.`;
          this._group(_t('Clim') + ' ' + (i + 2), false, () => {
            this._entity(p + 'entity', 'Entité climate', 'climate');
            this._nom(p + 'name');
            this._icon(p + 'icon', "Icône de l'onglet (mdi)");
            this._clim(p);
          });
        }
      });

      this._group('Affichage', false, () => {
        this._select('tab_style', 'Forme des onglets', [['tabs', 'Onglets'], ['rail', 'Rail']], 'tabs');
        this._select('tab_content', 'Contenu des onglets', [['temperature', 'Température'], ['name', 'Nom']], 'temperature', "Avec « température », l'onglet de la clim choisie porte son nom : sa température est déjà sur l'écran.");
      });

      this._group('Apparence', false, () => {
        this._group('Couleurs des modes', false, () => {
          for (const k of ['heat', 'cool', 'heat_cool', 'dry', 'fan_only', 'off']) this._color(MODES[k][1], MODES[k][0], MODES[k][2]);
        });
        this._group('Couleurs des touches et de l’écran', false, () => {
          this._color('color_fan_btn', 'Vitesse (touche)', AUTRES.color_fan_btn);
          this._color('color_swing', 'Volet (touche)', AUTRES.color_swing);
          this._color('color_side', 'Côté (touche)', AUTRES.color_side);
          this._color('color_setpoint', 'Touches + et −', AUTRES.color_setpoint);
          this._color('color_sensors', 'Pièce et humidité', AUTRES.color_sensors);
        });
      });

      this._group('Effets', false, () => {
        this._toggle('show_wind', 'Animation air', true);
        this._select('flow_quality', 'Qualité', [['auto', 'Auto — léger sur mobile et tablette (recommandé)'], ['full', 'Complet'], ['light', 'Léger'], ['off', 'Désactivé']], 'auto');
        this._select('demo', 'Démonstration', [['', 'Aucune'], ...['heat', 'cool', 'heat_cool', 'dry', 'fan_only', 'off'].map(k => [k, MODES[k][0]])], '', "Force un mode et le souffle à l'écran, sans rien envoyer à la clim.");
      });
    }
    _select(key, label, options, dflt, note) {
      const w = this._row(_t(label)).wrap;
      const s = document.createElement('select');
      s.style.cssText = 'width:100%;padding:6px 8px;border-radius:6px;cursor:pointer;' +
                        'background:var(--secondary-background-color);color:var(--primary-text-color);' +
                        'border:1px solid var(--ned-line);';
      options.forEach(opt => {
        // accepte une string nue (ex: NEON_FONTS) ou un tuple [valeur, libellé] (ex: flow_quality)
        const [v, lbl] = Array.isArray(opt) ? opt : [opt, opt];
        const o = document.createElement('option');
        o.value = v; o.textContent = _t(lbl); s.appendChild(o);
      });
      const cur = this._read(key);
      s.dataset.key = key; s.dataset.dflt = dflt;   // resynchro : clé absente = défaut
      s.value = (cur == null || cur === '') ? dflt : cur;
      s.addEventListener('change', () => this._set(key, s.value === dflt ? '' : s.value));
      w.appendChild(s);
      if (note) this._hint(note);
      return s;
    }

    constructor() { super(); this._config = {}; this._hass = null; this._rendered = false; }
    setConfig(c) { this._setConfigBase(c); }
    disconnectedCallback() { this._disconnectedBase(); }
    _setConfigBase(c) {
      this._config = structuredClone(c || {});   // la config reçue de HA est figée
      if (!this._rendered) { this._rendered = true; this._render(); }
      else this._syncValues();
    }
    set hass(h) { this._hass = h; if (_setLang(h, this) && this._rendered) this._render(); this._fillDatalists(); this._noms(); }   // JAMAIS de render ici
    _disconnectedBase() { this._rendered = false; }
    _read(key) {
      if (key === 'header.enabled' && this._config.header === false) return false;
      return key.includes('.')
        ? key.split('.').reduce((o, p) => (o && o[p] !== undefined ? o[p] : undefined), this._config)
        : this._config[key];
    }
    _set(key, value) {
      const nom = /(^|\.)name$/.test(key);
      if (nom && value === this._auto(key)) value = undefined;   // revenu au nom de l'entité : il la suit de nouveau
      const empty = value == null || (value === '' && !(nom && this._read(key.replace(/name$/, 'entity'))));
      if (key.includes('.')) {
        const parts = key.split('.');
        let o = this._config;
        for (let i = 0; i < parts.length - 1; i++) {
          // pollution de prototype : refus du segment avant tout accès en écriture
          const p = parts[i];
          if (p === '__proto__' || p === 'constructor' || p === 'prototype') return;
          if (p === 'header' && o[p] === false) o[p] = { enabled: false };   // écriture courte : l'en-tête reste masqué
          if (!o[p] || typeof o[p] !== 'object') o[p] = /^\d+$/.test(parts[i + 1]) ? [] : {};
          o = o[p];
        }
        const last = parts[parts.length - 1];
        if (last === '__proto__' || last === 'constructor' || last === 'prototype') return;
        if (empty) delete o[last]; else o[last] = value;
        if (Array.isArray(this._config[parts[0]])) {
          /* liste : trous comblés par {}, éléments vides de queue retirés */
          const arr = this._config[parts[0]];
          for (let k = 0; k < arr.length; k++) if (!arr[k]) arr[k] = {};
          while (arr.length && !Object.keys(arr[arr.length - 1]).length) arr.pop();
          if (!arr.length) delete this._config[parts[0]];
        } else {
          const parent = parts.slice(0, -1).reduce((a, k) => a && a[k], this._config);
          if (parent && typeof parent === 'object' && !Object.keys(parent).length) delete this._config[parts[0]];
        }
      } else if (key === '__proto__' || key === 'constructor' || key === 'prototype') { return; }
      else if (empty) { delete this._config[key]; }
      else { this._config[key] = value; }
      this.dispatchEvent(new CustomEvent('config-changed',
        { detail: { config: structuredClone(this._config) }, bubbles: true, composed: true }));
    }
    _syncValues() {
      const active = this.querySelector(':focus') || document.activeElement;
      this.querySelectorAll('[data-key]').forEach(el => {
        if (el === active) return;
        const v = this._read(el.dataset.key);
        if (el.type === 'checkbox') el.checked = el.dataset.defaultOn ? (v !== false) : !!v;
        else {
          el.value = (v == null || v === '') ? (el.dataset.dflt ?? '') : v;
          el._show?.();
          if (el._pick) el._pick.value = this._toHex(el.value) || (el._cssDefault ? this._resolveColor(el._cssDefault) : null) || '#6200EA';
        }
      });
      this._noms();
      this._bindIconPreviews(true);
    }
    // Titre de section fixe (non repliable) — repère visuel plat, comme sur les autres cards néon.
    _section(t) {
      this._target = null; // les sections top-level reviennent s'ancrer directement sur `this`
      const d = document.createElement('div'); d.className = 'sec'; d.textContent = _t(t); this.appendChild(d);
      return d;
    }
    // Sous-groupe repliable (pattern storey-battery-card-gl.js / neon-solar-production-card.js) —
    // ha-expansion-panel natif HA. buildFn() ré-ancre les helpers dessus via _target, puis restaure
    // l'ancrage précédent (permet d'imbrer, même si on ne l'utilise pas ici).
    _group(title, expanded, buildFn) {
      const panel = document.createElement('ha-expansion-panel');
      panel.outlined = true;
      panel.header = _t(title);
      if (expanded) panel.expanded = true;
      (this._target || this).appendChild(panel);
      const prevTarget = this._target;
      this._target = panel;
      buildFn();
      this._target = prevTarget;
      return panel;
    }
    _hint(t) { const d = document.createElement('div'); d.className = 'hint'; d.textContent = _t(t); (this._target || this).appendChild(d); return d; }
    _text(key, label, ph = '') {
      const w = this._row(_t(label)).wrap;
      const inp = document.createElement('input');
      inp.type = 'text'; inp.placeholder = _t(ph); inp.dataset.key = key; inp.value = this._read(key) ?? '';
      inp.addEventListener('input', () => this._set(key, inp.value));
      w.appendChild(inp); return inp;
    }
    _toggle(key, label, defaultOn = false) {
      const w = this._row(_t(label)).wrap;
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.dataset.key = key;
      if (defaultOn) cb.dataset.defaultOn = '1';
      const v = this._read(key); cb.checked = defaultOn ? (v !== false) : !!v;
      cb.style.cssText = 'width:38px;height:20px;cursor:pointer;accent-color:var(--primary-color);flex:none;';
      cb.addEventListener('change', () => this._set(key, cb.checked));
      w.appendChild(cb); return cb;
    }
    _color(key, label, cssDefault = null, ph = 'ex: #FF3366 / var(--primary-color)') {
      const w = this._row(_t(label)).wrap;
      const box = document.createElement('div'); box.className = 'color-row';
      const txt = document.createElement('input'); txt.type = 'text'; txt.placeholder = _t(ph); txt.dataset.key = key; txt.value = this._read(key) ?? '';
      const pick = document.createElement('input'); pick.type = 'color';
      txt._pick = pick; txt._cssDefault = cssDefault;
      const refresh = () => { pick.value = this._toHex(txt.value) || (cssDefault ? this._resolveColor(cssDefault) : null) || '#6200EA'; };
      txt.addEventListener('input', () => { this._set(key, txt.value); refresh(); });
      pick.addEventListener('input', () => { txt.value = pick.value; this._set(key, pick.value); });
      box.appendChild(txt); box.appendChild(pick); w.appendChild(box); refresh(); return txt;
    }
    _resolveColor(css) {
      try {
        const probe = document.createElement('span');
        probe.style.cssText = 'position:absolute;left:-9999px;top:-9999px';
        probe.style.color = typeof css === 'function' ? css() : css;
        this.appendChild(probe);
        const rgb = getComputedStyle(probe).color; probe.remove();
        const m = rgb.match(/(\d+),\s*(\d+),\s*(\d+)/);
        return m ? '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') : null;
      } catch { return null; }
    }
    _icon(key, label) {
      const w = this._row(`${_t(label)} — <a href="https://pictogrammers.com/library/mdi/" target="_blank" rel="noopener" class="mdi-link">${_t('parcourir')} ↗</a>`, true).wrap;
      const box = document.createElement('div'); box.className = 'icon-row';
      const inp = document.createElement('input'); inp.type = 'text'; inp.placeholder = 'mdi:home'; inp.dataset.key = key; inp.value = this._read(key) ?? '';
      const prev = document.createElement('div'); prev.className = 'icon-preview'; prev.dataset.preview = key;
      inp.addEventListener('input', () => this._set(key, inp.value));
      box.appendChild(inp); box.appendChild(prev); w.appendChild(box); return inp;
    }
    /* `dc` : device_class attendue (temperature, humidity, power) — la liste ne propose que les capteurs qui matchent. */
    _entity(key, label, prefix = '', dc = '') {
      const w = this._row(_t(label)).wrap;
      const inp = document.createElement('input'); inp.type = 'text'; inp.autocomplete = 'off';
      inp.placeholder = (prefix || 'domain') + '.…'; inp.dataset.key = key; inp.dataset.prefix = prefix; inp.dataset.dc = dc;
      inp.setAttribute('list', `ncc2-ent-${(prefix || 'all').replace(/[^a-z]/g, '')}${dc ? '-' + dc : ''}`);
      inp.value = this._read(key) ?? '';
      inp.addEventListener('input', () => this._set(key, inp.value.trim()));
      w.appendChild(inp); return inp;
    }
    _row(labelHtml, isHtml = false) {
      const row = document.createElement('div'); row.className = 'row';
      const lbl = document.createElement('label');
      if (isHtml) lbl.innerHTML = labelHtml; else lbl.textContent = labelHtml;
      const wrap = document.createElement('div'); wrap.className = 'field-wrap';
      row.appendChild(lbl); row.appendChild(wrap); (this._target || this).appendChild(row);
      return { row, wrap };
    }
    _toHex(c) {
      if (!c) return null;
      if (/^#[0-9a-f]{6}$/i.test(c)) return c;
      const m = c.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/i);
      return m ? '#' + [m[1], m[2], m[3]].map(n => (+n).toString(16).padStart(2, '0')).join('') : _nccCssOk('color', c.trim()) ? this._resolveColor(c.trim()) : null;
    }
    _bindIconPreviews(resyncOnly = false) {
      this.querySelectorAll('.icon-preview[data-preview]').forEach(prev => {
        const inp = this.querySelector(`input[data-key="${prev.dataset.preview}"]`);
        const upd = () => {
          const val = (inp && inp.value || '').trim();
          prev.innerHTML = '';
          if (/^mdi:[a-zA-Z0-9_-]+$/.test(val)) {
            const ico = document.createElement('ha-icon');
            ico.setAttribute('icon', val); ico.style.cssText = '--mdc-icon-size:20px';
            prev.appendChild(ico);
          }
        };
        if (!resyncOnly && inp && !inp._previewBound) { inp.addEventListener('input', upd); inp._previewBound = true; }
        upd();
      });
    }
    _fillDatalists() {
      if (!this._hass) return;
      const faites = new Set(), tous = Object.keys(this._hass.states);
      this.querySelectorAll('input[data-prefix]').forEach(inp => {
        const id = inp.getAttribute('list'); if (!id || faites.has(id)) return; faites.add(id);
        let dl = this.querySelector('#' + id);
        if (!dl) { dl = document.createElement('datalist'); dl.id = id; this.appendChild(dl); }
        const dc = inp.dataset.dc;
        const TEMP_UNITS = ['°C', '°F', 'K'];
        const match = e => {
          if (!e.startsWith(inp.dataset.prefix || '')) return false;
          if (!dc) return true;
          const at = this._hass.states[e].attributes || {};
          return at.device_class === dc
            || (!at.device_class && ((dc === 'temperature' && TEMP_UNITS.includes(at.unit_of_measurement))
                                  || (dc === 'power' && ['W', 'kW'].includes(at.unit_of_measurement))));
        };
        const ids = tous.filter(match).sort(), sig = ids.map(i => i + '|' + (this._hass.states[i].attributes?.friendly_name ?? '')).join();
        if (dl._sig === sig) return; dl._sig = sig;
        dl.textContent = '';
        const frag = document.createDocumentFragment();
        ids.forEach(id2 => { const o = document.createElement('option'); o.value = id2;
          const fn = this._hass.states[id2].attributes?.friendly_name; if (fn && fn !== id2) o.label = fn; frag.appendChild(o); });
        dl.appendChild(frag);
      });
    }
    _css() {
      return `
        :host { display:block; padding:14px; font-family:var(--primary-font-family,Roboto,sans-serif); }
        neon-climate-card-v2-editor { --ned-label:color-mix(in srgb,var(--primary-text-color) 82%,transparent); --ned-dim:color-mix(in srgb,var(--primary-text-color) 60%,transparent);
          --ned-accent:color-mix(in srgb,var(--primary-color) 55%,var(--primary-text-color)); --ned-line:color-mix(in srgb,var(--primary-color) 55%,transparent); }
        neon-climate-card-v2-editor ha-expansion-panel { --outline-color:var(--ned-line); --expansion-panel-summary-padding:0 12px; color:var(--primary-text-color); }
        .sec { font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ned-accent);margin:16px 0 6px;padding-bottom:4px;border-bottom:1px solid var(--ned-line); }
        .sec:first-child { margin-top:0; }
        ha-expansion-panel { display:block; margin:8px 0; --expansion-panel-content-padding:8px 12px 12px; }
        ha-expansion-panel .row:first-child { margin-top:2px; }
        .row { display:flex;align-items:center;gap:8px;margin-bottom:6px; }
        .row label { flex:0 0 160px;font-size:12px;color:var(--ned-label); }
        .row label .mdi-link { color:var(--ned-accent);font-size:9px;text-transform:none;letter-spacing:0; }
        .field-wrap { flex:1;min-width:0;display:flex; }
        input[type=text],input[type=number],select { flex:1;width:100%;padding:4px 8px;border:1px solid var(--ned-line);border-radius:4px;background:var(--card-background-color);color:var(--primary-text-color);font-size:12px;outline:none;box-sizing:border-box; }
        select { cursor:pointer; }
        input:focus,select:focus { box-shadow:0 0 0 1px var(--primary-color); }
        input[type=number]::-webkit-inner-spin-button { opacity:1; }
        .color-row { display:flex;gap:8px;flex:1; }
        .color-row input[type=text] { flex:1; }
        .color-row input[type=color] { width:36px;height:28px;flex:none;padding:0;border:none;background:none;border-radius:4px;cursor:pointer; }
        .icon-row { display:flex;gap:8px;flex:1;align-items:center; }
        .icon-row input { flex:1; }
        .icon-preview { width:30px;height:28px;flex:none;display:flex;align-items:center;justify-content:center;border:1px solid var(--ned-line);border-radius:4px;color:var(--primary-text-color); }
        .hint { font-size:11px;color:var(--ned-dim);font-style:italic;margin:-2px 0 6px 168px; }
      `;
    }
    _render() {
      this.innerHTML = '';
      this._target = null;
      const st = document.createElement('style'); st.textContent = this._css(); this.appendChild(st);
      this._schema();
      this._fillDatalists();
      this._bindIconPreviews();
    }
  
  }


  customElements.define('neon-climate-card-v2-editor', NeonClimateCardV2Editor);
  customElements.define('neon-climate-card-v2', NeonClimateCardV2);
  if (!Array.isArray(window.customCards)) window.customCards = [];
  window.customCards.push({ type: 'neon-climate-card-v2', name: 'Neon Climate Card V2', description: 'Black glass neon air conditioner: simulated airflow and moving louver, one or several units', preview: true });
  console.info('%c NEON-CLIMATE-CARD-V2 %c v' + CARD_VERSION + ' ', 'background:#00D4FF;color:#000;font-weight:700', 'background:#9D00FF;color:#fff');
})();
