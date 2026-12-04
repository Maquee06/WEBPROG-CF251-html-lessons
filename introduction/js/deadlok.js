// Vue 3 app for the personal profile site (Vue itself is loaded from the CDN in index.html)
const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
  setup() {
    // ---- DATA (edit these!) ----
    const nameLines = ['KURT', 'FERRER'];
    // tiny deterministic jitter so letters sit crooked like hand-painted lettering
    const jit = n => ({ transform: `translateY(${((n*53)%7-3)*2}px) rotate(${((n*37)%9-4)*1.4}deg)` });

    const G = 'text-anchor="middle" font-family="Londrina Solid, Impact, sans-serif" font-weight="900" fill="#2b2a0c" stroke="none"';
    const langs = [
      { name:'JavaScript', svg:`<rect x="8" y="8" width="32" height="32" rx="4"/><text x="24" y="33" font-size="19" ${G}>JS</text>` },
      { name:'HTML', svg:`<path d="M10 8h28l-2.5 28L24 41 12.5 36z"/><text x="24" y="31" font-size="19" ${G}>5</text>` },
      { name:'CSS', svg:`<path d="M10 8h28l-2.5 28L24 41 12.5 36z"/><text x="24" y="31" font-size="19" ${G}>3</text>` },
      { name:'Python', svg:`<rect x="9" y="7" width="22" height="22" rx="9"/><rect x="17" y="19" width="22" height="22" rx="9"/><circle cx="17" cy="15" r="2" fill="#2b2a0c" stroke="none"/><circle cx="31" cy="33" r="2" fill="#2b2a0c" stroke="none"/>` },
    ];

    // icons echo the shop sidebar tabs: star, target, pentagram, cross
    const heroes = [
      { name:'JavaScript', short:'JS', color:'#9caf88', icon:'<polygon points="24,6 29.5,18 42,19.5 32.5,28 35.5,41 24,34.5 12.5,41 15.5,28 6,19.5 18.5,18"/>',
        bars:[ { label:'Role', text:'Logic and interaction.' }, { label:'Strength', text:'Runs right in the browser and powers Vue.' }, { label:'Used for', text:'This site: tabs, albums, animations.' } ] },
      { name:'HTML', short:'HTML', color:'#c8c26a', icon:'<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8"/>',
        bars:[ { label:'Role', text:'Structure and meaning.' }, { label:'Strength', text:'Semantic tags that browsers understand.' }, { label:'Used for', text:'Every page in my lessons repo.' } ] },
      { name:'CSS', short:'CSS', color:'#5fbfa0', icon:'<circle cx="24" cy="24" r="17"/><path d="M24 8L33.4 36.9L8.8 19.1H39.2L14.6 36.9Z"/>',
        bars:[ { label:'Role', text:'Style and layout.' }, { label:'Strength', text:'Flexbox, grid and keyframe animation.' }, { label:'Used for', text:'The lopsided look and the wobble.' } ] },
      { name:'Python / Django', short:'PY', color:'#d6e2c0', icon:'<path d="M19 6h10v13h13v10H29v13H19V29H6V19h13z"/>',
        bars:[ { label:'Role', text:'Backend logic.' }, { label:'Strength', text:'Views, models and templates.' }, { label:'Used for', text:'Web apps backed by a database.' } ] },
    ];
    const shop = [
      { id:'games', label:'Games', color:'var(--sage)', items:[
        { name:'Deadlock', text:'Hero shooter / MOBA mashup. The reason this site exists.' },
        { name:'Fortnite', text:'Build, drop, repeat.' }, { name:'Disco Elysium', text:'Best RPG I know.' } ] },
      { id:'music', label:'Music', color:'var(--olive)', items:[ { name:'Bass guitar', text:'Holding down the low end.' } ] },
      { id:'models', label:'Models', color:'var(--mint)', items:[ { name:'Gundam kits', text:'Snap, sand, paint, display.' } ] },
    ];
    // cover = same image links as my profile page; swap in a file from the repo (e.g. 'img/in-rainbows.jpg') if one ever breaks
    const albums = [
      { title:'Getting Killed', artist:'Geese', url:'https://open.spotify.com/album/0eeXb23yMW6EaIgm63xxPC',
        cover:'https://uk.rarevinyl.com/cdn/shop/files/geese-getting-killed-clear-vinyl-us-vinyl-lp-album-record-ptps60lpx-902230_2048x2063.jpg?v=1790006958' },
      { title:'In Rainbows', artist:'Radiohead', url:'https://open.spotify.com/album/5vkqYmiPBYLaalcmjujWxK',
        cover:'https://images-na.ssl-images-amazon.com/images/I/A1MwaIeBpwL.jpg' },
      { title:'2 Step Marv', artist:'Kjwan', url:'https://open.spotify.com/album/6YOaCvMZqacvCIqqcCZtbs',
        cover:'https://i.discogs.com/1IKXKC_RInUdH05RMSpWlgLdAK_EfMxFvUGpdALe5SY/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE0NzE3/MjI1LTE3MjUzNDYw/ODEtOTgxNi5qcGVn.jpeg' },
      { title:"Thanks to the Moon's Gravitational Pull", artist:'Sandwich', url:'https://open.spotify.com/album/73bndYAp5hzv84ZXz4u7WK',
        cover:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ01KRedz1z02bmKYxd1Ge7tHsR1885I7_ODOCr-F0TtegkLoIKsjNLBLI&s=10' },
    ];
    const sections = [{id:'skills',label:'IT'},{id:'hobbies',label:'Hobbies'},{id:'music',label:'Albums'},{id:'links',label:'Find me'}];

    const active = ref(0);
    const tab = ref('games');
    const currentTab = computed(() => shop.find(t => t.id === tab.value));
    const openAlbum = ref(null);
    const failed = reactive({});

    onMounted(() => {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.15 });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
      addEventListener('keydown', e => { const n = parseInt(e.key, 10); if (n >= 1 && n <= heroes.length) active.value = n - 1; });

      // mouse follow: ease toward the pointer, write --mx/--my (-1..1) onto the photo stage and the background
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const els = [...document.querySelectorAll('[data-par]')];
        let tx = 0, ty = 0, cx = 0, cy = 0;
        addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
        (function loop() {
          cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
          if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) els.forEach(el => { el.style.setProperty('--mx', cx.toFixed(3)); el.style.setProperty('--my', cy.toFixed(3)); });
          requestAnimationFrame(loop);
        })();
      }
    });

    return { nameLines, jit, langs, heroes, shop, albums, sections, active, tab, currentTab, openAlbum, failed };
  }
}).mount('#app');
