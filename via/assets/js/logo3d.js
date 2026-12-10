/* Outline of the "SL" monogram traced from the real logo image (ring radius = 1). */
const MONO = [[[0.2333,-0.4297],[0.2556,-0.4272],[0.3251,-0.4292],[0.645,-0.4299],[0.7034,-0.429],[0.7115,-0.4282],[0.716,-0.4263],[0.7192,-0.4226],[0.7208,-0.4171],[0.7237,-0.3712],[0.7308,-0.3127],[0.7496,-0.1945],[0.749,-0.1862],[0.7466,-0.1828],[0.7438,-0.1817],[0.7396,-0.1825],[0.7351,-0.1862],[0.6925,-0.2446],[0.6714,-0.2678],[0.6466,-0.2919],[0.6214,-0.3125],[0.5981,-0.328],[0.5713,-0.3421],[0.5491,-0.3516],[0.5143,-0.363],[0.492,-0.3686],[0.4545,-0.3749],[0.4281,-0.377],[0.3752,-0.3784],[0.3015,-0.3752],[0.2681,-0.372],[0.2625,-0.3689],[0.2598,-0.3642],[0.2588,-0.3531],[0.2599,-0.2877],[0.2588,-0.2627],[0.2562,-0.2418],[0.2518,-0.2237],[0.2469,-0.2098],[0.2324,-0.1764],[0.2194,-0.1525],[0.2172,-0.1445],[0.2184,-0.1375],[0.224,-0.125],[0.2365,-0.1083],[0.2384,-0.0986],[0.2392,-0.0457],[0.238,0.0127],[0.2399,0.1323],[0.24,0.2686],[0.2409,0.3256],[0.2437,0.3479],[0.2407,0.3771],[0.2407,0.4202],[0.2426,0.4536],[0.2464,0.4759],[0.2523,0.4939],[0.2625,0.5134],[0.2751,0.5295],[0.2918,0.544],[0.3071,0.5527],[0.3293,0.5601],[0.3571,0.565],[0.3627,0.5669],[0.3665,0.5704],[0.3683,0.5747],[0.3682,0.5802],[0.3655,0.5855],[0.3599,0.5886],[0.3516,0.5895],[0.1499,0.5898],[0.1402,0.5919],[0.1165,0.6039],[0.1068,0.6053],[0.0776,0.6018],[0.0609,0.6035],[0.0539,0.6031],[0.0428,0.5999],[0.0289,0.5921],[0.0205,0.5904],[-0.1185,0.5894],[-0.1269,0.5867],[-0.1309,0.5802],[-0.13,0.5732],[-0.1255,0.5689],[-0.0991,0.5651],[-0.0712,0.5577],[-0.0448,0.5478],[-0.0226,0.536],[-0.0116,0.5287],[-0.0045,0.5218],[0.0024,0.512],[0.009,0.4995],[0.0168,0.48],[0.0219,0.4606],[0.0245,0.4425],[0.0269,0.4049],[0.0251,0.1657],[0.0251,0.0975],[0.0264,0.0517],[0.0289,0.047],[0.0338,0.0433],[0.0637,0.0313],[0.0915,0.0183],[0.1147,0.0044],[0.1276,-0.0019],[0.1727,-0.0443],[0.2078,-0.0846],[0.2137,-0.0944],[0.214,-0.0999],[0.2114,-0.1055],[0.2041,-0.1138],[0.1986,-0.116],[0.1916,-0.1124],[0.1582,-0.0735],[0.1318,-0.0495],[0.1082,-0.0316],[0.0619,-0.0026],[0.0066,0.0255],[-0.1088,0.0763],[-0.1506,0.0934],[-0.1964,0.109],[-0.2354,0.1242],[-0.3299,0.174],[-0.3981,0.2127],[-0.4537,0.2463],[-0.4843,0.2668],[-0.5074,0.2839],[-0.5394,0.3145],[-0.5539,0.3326],[-0.5652,0.3493],[-0.5733,0.3646],[-0.5798,0.3813],[-0.5859,0.4052],[-0.5881,0.4313],[-0.5866,0.4494],[-0.58,0.4759],[-0.5789,0.4912],[-0.5747,0.5023],[-0.5668,0.5162],[-0.5566,0.5302],[-0.5469,0.5399],[-0.5274,0.5544],[-0.5107,0.5626],[-0.5024,0.5652],[-0.4982,0.5646],[-0.4927,0.5577],[-0.4871,0.5552],[-0.4356,0.5609],[-0.3995,0.5584],[-0.38,0.5549],[-0.3522,0.5459],[-0.3272,0.5347],[-0.3107,0.5259],[-0.2785,0.5024],[-0.2521,0.4768],[-0.2324,0.4536],[-0.2089,0.4225],[-0.1633,0.3562],[-0.1352,0.3113],[-0.113,0.2698],[-0.106,0.2635],[-0.1018,0.2624],[-0.0977,0.2629],[-0.0936,0.2658],[-0.0918,0.27],[-0.0905,0.2992],[-0.0897,0.4397],[-0.0926,0.4759],[-0.0953,0.4898],[-0.1005,0.5001],[-0.1144,0.516],[-0.1297,0.529],[-0.163,0.5494],[-0.1853,0.56],[-0.2201,0.5735],[-0.266,0.5872],[-0.3077,0.5953],[-0.3286,0.5981],[-0.3619,0.6006],[-0.4217,0.6009],[-0.444,0.6056],[-0.4509,0.6039],[-0.4649,0.5964],[-0.4941,0.5905],[-0.5149,0.5848],[-0.5608,0.568],[-0.5914,0.5531],[-0.6165,0.5385],[-0.6331,0.5271],[-0.6526,0.5114],[-0.669,0.4953],[-0.6846,0.4772],[-0.7082,0.4407],[-0.7235,0.4049],[-0.7328,0.3646],[-0.7354,0.3396],[-0.7356,0.3187],[-0.7303,0.2784],[-0.7249,0.2589],[-0.718,0.241],[-0.7101,0.2255],[-0.6982,0.206],[-0.6804,0.1815],[-0.661,0.1614],[-0.6317,0.1358],[-0.5984,0.1125],[-0.5205,0.0664],[-0.4503,0.028],[-0.357,-0.0193],[-0.2941,-0.0527],[-0.2521,-0.0774],[-0.2192,-0.1013],[-0.2062,-0.1132],[-0.1936,-0.1281],[-0.185,-0.1417],[-0.174,-0.1639],[-0.1685,-0.1806],[-0.1642,-0.2015],[-0.1629,-0.2154],[-0.1629,-0.2349],[-0.1654,-0.2543],[-0.1714,-0.2762],[-0.1765,-0.2891],[-0.1871,-0.3072],[-0.1923,-0.3134],[-0.2048,-0.3221],[-0.2109,-0.328],[-0.2233,-0.3503],[-0.2409,-0.3628],[-0.2604,-0.372],[-0.2771,-0.3781],[-0.3007,-0.3838],[-0.3188,-0.3866],[-0.3438,-0.3875],[-0.3703,-0.3862],[-0.3884,-0.3834],[-0.4162,-0.3764],[-0.4537,-0.3619],[-0.4941,-0.3384],[-0.532,-0.31],[-0.5678,-0.2757],[-0.5931,-0.246],[-0.6101,-0.2209],[-0.6463,-0.1584],[-0.6836,-0.0846],[-0.6883,-0.0791],[-0.6929,-0.0782],[-0.6957,-0.0799],[-0.6976,-0.0833],[-0.6988,-0.093],[-0.6988,-0.3127],[-0.698,-0.3336],[-0.6946,-0.342],[-0.6846,-0.348],[-0.6317,-0.3672],[-0.5747,-0.3868],[-0.533,-0.3989],[-0.4788,-0.4101],[-0.4231,-0.4173],[-0.3911,-0.4197],[-0.3619,-0.4201],[-0.3244,-0.4185],[-0.3035,-0.4168],[-0.2715,-0.4121],[-0.2173,-0.4007],[-0.1617,-0.3829],[-0.1464,-0.3826],[-0.1415,-0.3809],[-0.1298,-0.367],[-0.0977,-0.3466],[-0.0761,-0.3294],[-0.0598,-0.3127],[-0.0465,-0.2947],[-0.0309,-0.2668],[-0.0238,-0.2502],[-0.0153,-0.2182],[-0.0081,-0.1737],[-0.008,-0.15],[-0.0118,-0.1152],[-0.0165,-0.0944],[-0.026,-0.068],[-0.0385,-0.0415],[-0.0521,-0.0193],[-0.0685,0.0035],[-0.1044,0.0433],[-0.1066,0.0475],[-0.1059,0.0489],[-0.1032,0.049],[-0.0947,0.0461],[-0.0796,0.0381],[-0.0357,0.0085],[0.0005,-0.0207],[0.0433,-0.0638],[0.0691,-0.0972],[0.0881,-0.1292],[0.1049,-0.1667],[0.113,-0.2001],[0.1178,-0.2446],[0.1142,-0.2794],[0.1109,-0.2961],[0.1054,-0.3141],[0.0986,-0.3308],[0.0899,-0.3475],[0.0742,-0.3684],[0.0539,-0.3853],[0.04,-0.393],[0.0233,-0.3993],[-0.0156,-0.4071],[-0.0195,-0.4101],[-0.021,-0.4129],[-0.0214,-0.4171],[-0.0198,-0.4212],[-0.0156,-0.4243],[-0.0073,-0.4257],[0.0414,-0.4271],[0.1666,-0.4273],[0.1749,-0.4289],[0.1916,-0.437],[0.2111,-0.438]]];

/* The logo image is a square crop centred on the ring: ring radius 1438 px, crop half-size 1530 px. */
const LOGO_UV = 1438 / (2 * 1530);
/* Pixels of the 1024 px logo per scene unit (ring radius 1 = 481 px): same mapping as the monogram texture */
const PX = LOGO_UV * 1024;
const COIN = 1.52;

/* "— INNOVA —" of the 2D logo (logo-sl-innova-1024, made by _build/make_logo_innova.py), in its pixels:
   cap top 762, cap height 47, Inter 500, letter-spacing .36 em, white-to-silver gradient;
   side lines 86 x 4.6 px, 34 px from the text, centred on the caps. */
const INNOVA = { word: 'INNOVA', capTop: 762, cap: 47, track: .36, lineLen: 86, lineGap: 34, lineW: 4.6, pad: 8 };

const host = document.querySelector('[data-logo3d]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasGL = () => {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    gl && gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
};

/* The real logo image stays on screen whenever the 3D version cannot run:
   reduced motion, no WebGL, CDN blocked, renderer or texture failure. */
const fallback = () => {
  host.classList.remove('is-ready');
  host.classList.add('is-fallback');
  host.querySelector('canvas')?.remove();
};

let THREE, toCreasedNormals;
if (host && !reduce && hasGL()) {
  try {
    [THREE, { toCreasedNormals }] = await Promise.all([import('three'), import('three/addons/utils/BufferGeometryUtils.js')]);
    await init();
  } catch { fallback(); }
} else if (host) fallback();

async function init() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 50);
  camera.position.set(0, 0, 7.4);

  /* Studio of white strip lights: chrome banding on bevels, side walls and rings */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = new THREE.Scene();
  studio.background = new THREE.Color(0x020202);
  const strip = (w, h, x, y, z, rx, ry, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0); studio.add(m);
  };
  strip(14, 1.4, 0, 6, -1, Math.PI / 2, 0, 4);
  strip(1.1, 9, -7, .5, 1, 0, Math.PI / 2, 2.6);
  strip(.8, 9, 7, 0, -1.5, 0, -Math.PI / 2, 1.8);
  strip(12, 4.5, 0, 1.6, 9, 0, Math.PI, 1.5);
  strip(12, 1, 0, -2.6, 8.5, 0, Math.PI, 3.4);
  strip(1, 6, -3.5, 0, 8, 0, Math.PI, 2.2);
  scene.environment = pmrem.fromScene(studio, .02).texture;
  pmrem.dispose();
  studio.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });

  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(-2, 3, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 2.4); rim.position.set(3, 1.5, -4); scene.add(rim);

  /* Letter faces carry the real chrome artwork of the logo: cap UVs are the outline coordinates.
     The INNOVA lettering needs the self-hosted Inter: wait for it (at most 3 s, then draw with what is there). */
  const fontReady = document.fonts
    ? Promise.race([document.fonts.load('500 64px Inter'), new Promise(r => setTimeout(r, 3000))]).catch(() => {})
    : null;
  const [logoTex] = await Promise.all([new THREE.TextureLoader().loadAsync('assets/logo-sl-1024.webp'), fontReady]);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.repeat.set(LOGO_UV, LOGO_UV);
  logoTex.offset.set(.5, .5);
  logoTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const face = new THREE.MeshStandardMaterial({
    map: logoTex, emissive: 0xffffff, emissiveMap: logoTex, emissiveIntensity: .8,
    metalness: 0, roughness: .3, envMapIntensity: .6, toneMapped: false
  });
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: .16, envMapIntensity: 1.25, clearcoat: .6, clearcoatRoughness: .08 });
  const chromeSide = new THREE.MeshPhysicalMaterial({ color: 0xcfcfcf, metalness: 1, roughness: .22, envMapIntensity: 1.1 });

  /* Monogram extruded from the traced outline (trace noise removed), raised on both faces of a black plate */
  const clean = pts => pts.reduce((o, p) => { const q = o[o.length - 1]; if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= .012) o.push(p); return o; }, []);
  const shapes = MONO.map(pts => new THREE.Shape(clean(pts).map(([x, y]) => new THREE.Vector2(x, y))));
  const PLATE = .035;
  const monoGeo = toCreasedNormals(new THREE.ExtrudeGeometry(shapes, { depth: .06, bevelEnabled: true, bevelThickness: .024, bevelSize: .008, bevelSegments: 3, curveSegments: 1 }), Math.PI / 5);
  const front = new THREE.Mesh(monoGeo, [face, chromeSide]);
  front.position.z = PLATE;
  const back = new THREE.Mesh(monoGeo, [face, chromeSide]);
  back.rotation.y = Math.PI; back.position.z = -PLATE;

  const coin = new THREE.Group();
  coin.add(front, back);
  coin.add(new THREE.Mesh(new THREE.CylinderGeometry(.955, .955, PLATE * 2, 128, 1).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000 })));
  /* The double ring of the logo */
  coin.add(new THREE.Mesh(new THREE.TorusGeometry(.982, .011, 16, 256), chrome));
  coin.add(new THREE.Mesh(new THREE.TorusGeometry(1.018, .011, 16, 256), chrome));

  /* Star-like glints on the ring, at the same angles as in the logo */
  const glintTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d');
    const rad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    rad.addColorStop(0, 'rgba(255,255,255,1)'); rad.addColorStop(.12, 'rgba(255,255,255,.8)'); rad.addColorStop(.35, 'rgba(255,255,255,.12)'); rad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rad; g.fillRect(0, 0, 128, 128);
    const ray = horizontal => {
      const lg = horizontal ? g.createLinearGradient(0, 64, 128, 64) : g.createLinearGradient(64, 0, 64, 128);
      lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,1)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg; horizontal ? g.fillRect(0, 62.5, 128, 3) : g.fillRect(62.5, 0, 3, 128);
    };
    ray(true); ray(false);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glints = [8, 53, 126, 189, 231, 317].map((deg, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glintTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    const a = deg * Math.PI / 180;
    s.position.set(Math.cos(a) * 1.018, Math.sin(a) * 1.018, .02);
    s.userData = { phase: i * 1.7, base: .2 + (i % 3) * .03 };
    s.scale.set(s.userData.base, s.userData.base, 1); s.material.opacity = .55;
    coin.add(s);
    return s;
  });

  /* "— INNOVA —" printed on the plate under the monogram, laid out exactly like the 2D logo.
     Drawn on a black canvas and added (additive blending) onto the black plate: the result is the 2D artwork
     itself, with no alpha fringes; the black around the ink adds nothing. */
  const innovaBox = (() => {
    const { word, capTop, cap, track, lineLen, lineGap, pad } = INNOVA;
    const fs = cap / .727; /* Inter cap height is .727 em */
    const g = document.createElement('canvas').getContext('2d');
    g.font = `500 ${fs}px Inter, sans-serif`;
    const w = s => g.measureText(s).width;
    const ls = fs * track;
    /* Pen position of each letter (kerning kept), plus letter-spacing after every letter as in CSS and SVG */
    const xs = [...word].map((ch, i) => w(word.slice(0, i + 1)) - w(ch) + i * ls);
    const adv = w(word) + word.length * ls;
    /* Centred like the SVG of the 2D logo: text-anchor middle at 512 + ls / 2 (the trailing spacing is not ink) */
    const x0 = 512 + ls / 2 - adv / 2, inkR = x0 + adv - ls;
    const left = x0 - lineGap - lineLen, right = inkR + lineGap + lineLen;
    return { fs, ls, xs: xs.map(x => x0 + x), x0, inkR, x: left - pad, y: capTop - pad, w: right - left + 2 * pad, h: cap + 2 * pad };
  })();
  const drawInnova = density => {
    const { word, capTop, cap, lineLen, lineGap, lineW } = INNOVA;
    const b = innovaBox;
    const c = document.createElement('canvas');
    c.width = Math.ceil(b.w * density); c.height = Math.ceil(b.h * density);
    const g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    /* From here on, coordinates are pixels of the 1024 px logo */
    const sx = c.width / b.w, sy = c.height / b.h;
    g.setTransform(sx, 0, 0, sy, -b.x * sx, -b.y * sy);
    const base = capTop + cap;
    const chrome = g.createLinearGradient(0, capTop, 0, base);
    chrome.addColorStop(0, '#ffffff'); chrome.addColorStop(.55, '#e9e9e9'); chrome.addColorStop(1, '#b8b8b8');
    g.font = `500 ${b.fs}px Inter, sans-serif`;
    g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.fillStyle = chrome;
    [...word].forEach((ch, i) => g.fillText(ch, b.xs[i], base));
    const line = (x, outer, inner) => {
      const lg = g.createLinearGradient(x, 0, x + lineLen, 0);
      lg.addColorStop(0, outer); lg.addColorStop(1, inner);
      g.fillStyle = lg; g.fillRect(x, capTop + cap / 2 - lineW / 2, lineLen, lineW);
    };
    line(b.x0 - lineGap - lineLen, '#bdbdbd', '#f7f7f7');
    line(b.inkR + lineGap, '#f7f7f7', '#bdbdbd');
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    /* Drawn at the size it is shown: plain bilinear filtering keeps the glyphs as sharp as page text (mipmaps blur them) */
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    t.userData.density = density;
    return t;
  };
  /* Texels per logo pixel: 1.25 per device pixel of the plate on screen (renderer pixel ratio included) */
  const innovaDensity = () => {
    const h = host.clientHeight || 520;
    const halfH = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const devicePxPerLogoPx = h / 2 / halfH * COIN / PX * renderer.getPixelRatio();
    return Math.min(4, Math.max(.35, Math.round(devicePxPerLogoPx * 1.25 * 100) / 100));
  };
  const innova = new THREE.Mesh(
    new THREE.PlaneGeometry(innovaBox.w / PX, innovaBox.h / PX),
    new THREE.MeshBasicMaterial({
      map: drawInnova(innovaDensity()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      /* just in front of the plate: a small real gap plus a depth offset, so no z-fighting even on 16-bit depth buffers */
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4
    })
  );
  innova.position.set((innovaBox.x + innovaBox.w / 2 - 512) / PX, (512 - innovaBox.y - innovaBox.h / 2) / PX, PLATE + .004);
  /* data-plain (QR landing): the brand name is set as page text right below, so the emblem shows only SL */
  const plain = host.hasAttribute('data-plain');
  if (!plain) coin.add(innova);
  /* After a resize that changes the hero size noticeably, redraw at the new size */
  const refreshInnova = () => {
    if (plain) return;
    const d = innovaDensity(), m = innova.material, r = d / m.map.userData.density;
    if (r > 1.2 || r < .8) { const old = m.map; m.map = drawInnova(d); old.dispose(); }
  };

  /* Same size as the logo image it replaces, so the cross-fade is seamless */
  coin.scale.setScalar(COIN);
  scene.add(coin);

  host.appendChild(renderer.domElement);
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    refreshInnova();
    if (!rafId && !lost) renderer.render(scene, camera);
  };

  /* Sober motion: a slow sway and a soft reaction to the pointer; no dragging, no scroll push */
  let tx = 0, ty = 0, rx = 0, ry = 0;
  let visible = true, lost = false, rafId = 0, started = false, t0 = 0, last = 0;
  addEventListener('pointermove', e => {
    tx = (e.clientY / innerHeight - .5) * .14;
    ty = (e.clientX / innerWidth - .5) * .22;
  }, { passive: true });

  /* Loop, paused when off-screen, in a hidden tab or after a lost GPU context */
  const kick = () => {
    if (!rafId && !lost && visible && !document.hidden) { last = performance.now(); rafId = requestAnimationFrame(frame); }
  };
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; cancelAnimationFrame(rafId); rafId = 0; fallback(); });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; kick(); }).observe(host);
  document.addEventListener('visibilitychange', kick);
  new ResizeObserver(resize).observe(host);

  const ease = x => 1 - Math.pow(1 - x, 3);
  function frame(now) {
    rafId = 0;
    if (lost || !visible || document.hidden) return;
    if (!started) { started = true; t0 = now; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    const k = ease(Math.min(1, t / 2.4));

    /* ±20° sway on a 16 s cycle, eased in during the first seconds */
    rx += (tx - rx) * .04; ry += (ty - ry) * .04;
    coin.rotation.y = (Math.sin(t * .39) * .34 + ry) * k;
    coin.rotation.x = (Math.sin(t * .27) * .04 + rx) * k;
    coin.rotation.z = Math.sin(t * .21) * .015 * k;
    coin.position.y = Math.sin(t * .5) * .02 * k;

    renderer.render(scene, camera);
    if (!host.classList.contains('is-ready')) host.classList.add('is-ready');
    rafId = requestAnimationFrame(frame);
  }

  resize();
  renderer.compile(scene, camera);
  kick();
}
