const { createApp, ref, reactive, computed, onMounted } = Vue;

createApp({
  template: `
    <nav>
      <span class="brand">AKI</span>
      <div class="links pix"><a v-for="s in sections" :key="s.id" :href="'#'+s.id">{{ s.label }}</a></div>
    </nav>

    <main>
      <!-- ========== HERO ========== -->
      <section id="about" class="hero reveal" style="margin-top:0">
        <div class="hero-text">
          <h1 class="rad" aria-label="Kurt Ferrer">
            <svg class="rsign" viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true"><path d="M5 118L16 110L32 192L55 4" vector-effect="non-scaling-stroke"/></svg>
            <span class="rtop" aria-hidden="true"></span>
            <span class="ln" v-for="(w,wi) in nameLines" :key="w" aria-hidden="true"><i v-for="(c,ci) in w" :key="ci" :style="jit(wi*7+ci)">{{ c }}</i></span>
          </h1>
          <div class="tapes"><span>BSCS-CF</span><span>2nd Year</span><span>KURT = AKI</span></div>
          <p class="lead">Computer Science student, bass player and Gundam builder. Currently losing sleep to Deadlock.</p>
          <div class="badges">
            <span v-for="l in langs" :key="l.name" class="badge" role="img" :aria-label="l.name" :title="l.name"><svg viewBox="0 0 48 48" v-html="l.svg"></svg></span>
          </div>
        </div>

        <!-- my photo; the frame layers and the photo drift against each other with the mouse -->
        <div class="stage" data-par>
          <div class="disc layer" style="--k:-12"></div>
          <div class="cut back layer" style="--k:-16"></div>
          <div class="cut rim"></div>
          <div class="cut photo"><img class="layer" style="--k:18" src="../me.jpg" alt="Photo of Kurt under green stage lights"></div>
        </div>
      </section>

      <!-- ========== MAIN AREA: content on the left, gallery on the right ========== -->
      <div class="layout">
        <div class="content">

          <!-- ========== EDUCATION (static card) ========== -->
          <section id="education" class="reveal">
            <h2 class="sec-title">Education</h2>
            <div class="edu">
              <div v-for="e in education" :key="e.program" class="edu-row">
                <span class="pix edu-when">{{ e.when }}</span>
                <div><h3>{{ e.program }}</h3><p>{{ e.school }}</p></div>
              </div>
            </div>
          </section>

          <!-- ========== IT EXPERIENCE ========== -->
          <section id="skills" class="reveal">
            <h2 class="sec-title">IT experience</h2>
            <div class="roster">
              <div class="stabs">
                <button v-for="(a,i) in heroes" :key="a.name" class="stab" :class="{on:i===active}" :style="{'--c':a.color}" :aria-label="a.name" @click="active=i">
                  <svg viewBox="0 0 48 48" v-html="a.icon"></svg><span>{{ a.short }}</span>
                </button>
              </div>
              <div class="rdetail">
                <h3 class="hname">{{ heroes[active].name }}</h3>
                <div class="bars" :key="active">
                  <div v-for="(b,i) in heroes[active].bars" :key="b.label" class="bar" :style="{'--i':i}">
                    <div class="wob"><span class="pix lab">{{ b.label }}</span><p>{{ b.text }}</p></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- ========== HOBBIES ========== -->
          <section id="hobbies" class="reveal">
            <h2 class="sec-title">Hobbies</h2>
            <div class="shop">
              <div class="tabs">
                <button v-for="t in shop" :key="t.id" class="tab" :class="{on:t.id===tab}" :style="{'--c':t.color}" @click="tab=t.id">{{ t.label }}</button>
              </div>
              <transition name="fade" mode="out-in">
                <div class="items" :class="{single: currentTab.items.length === 1}" :key="tab">
                  <article v-for="(it,i) in currentTab.items" :key="it.name" class="item" :style="{'--c':currentTab.color,'--i':i}">
                    <button class="imgbox" :disabled="failed[it.img]" :aria-label="'Enlarge photo: '+it.name" @click="lightbox={src:it.img,caption:it.name}">
                      <img v-if="!failed[it.img]" :src="it.img" :alt="it.name" loading="lazy" @error="failed[it.img]=true">
                      <span v-else class="ph"><span class="pix">Add photo</span><small>{{ it.img }}</small></span>
                    </button>
                    <div class="itext" :class="{'name-only': !it.text}"><h3>{{ it.name }}</h3><p v-if="it.text">{{ it.text }}</p></div>
                  </article>
                </div>
              </transition>
            </div>
          </section>

          <!-- ========== FAV ALBUMS ========== -->
          <section id="music" class="reveal">
            <h2 class="sec-title">Fav albums</h2>
            <div class="albums">
              <div v-for="al in albums" :key="al.title" class="album" :class="{open:openAlbum===al.title}">
                <button class="arow" :aria-expanded="openAlbum===al.title" @click="openAlbum = openAlbum===al.title ? null : al.title">
                  <b>{{ al.title }}</b><span>{{ al.artist }}</span>
                </button>
                <div class="cwrap">
                  <div class="cover" :inert="openAlbum===al.title ? null : ''">
                    <img v-if="!failed[al.cover]" :src="al.cover" :alt="al.title+' album cover'" loading="lazy" referrerpolicy="no-referrer" @error="failed[al.cover]=true">
                    <div v-else class="noimg">{{ al.title }}</div>
                    <div class="cinfo"><h3>{{ al.title }}</h3><p>{{ al.artist }}</p>
                      <a class="cta" :href="al.url" target="_blank" rel="noopener">Listen on Spotify</a></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- ========== FIND ME (socials) ========== -->
          <section id="links" class="reveal">
            <h2 class="sec-title">Find me</h2>
            <div class="socials">
              <a v-for="s in socials" :key="s.name" class="social" :href="s.url" target="_blank" rel="noopener" :style="{'--c':s.color}">
                <svg viewBox="0 0 48 48" v-html="s.icon"></svg>
                <span><span class="sname">{{ s.name }}</span><small>{{ s.handle }}</small></span>
              </a>
            </div>
            <p class="more">Also: <a href="https://www.w3schools.com/html/" target="_blank" rel="noopener">W3Schools HTML</a></p>
            <p class="more">Site resources: <a href="resources.html">Credits &amp; sources</a></p>
          </section>

          <!-- ========== LOG BOOK (placeholder, nothing is saved yet) ========== -->
          <section id="logbook" class="reveal">
            <h2 class="sec-title">Leave a comment!</h2>
            <p class="more" style="margin:-.6rem 0 1.4rem">Sign my log book. It isn't connected yet, so nothing you write is saved or sent for now. Full log book coming soon.</p>
            <div class="logbook">
              <form class="logform" @submit.prevent="signLog">
                <label>Your name
                  <input type="text" v-model="logName" maxlength="40" placeholder="e.g. Aki" required>
                </label>
                <label>Message
                  <textarea v-model="logMsg" maxlength="280" placeholder="Say hi, leave a note..." required></textarea>
                  <span class="count">{{ logMsg.length }}/280</span>
                </label>
                <button type="submit" class="cta">Sign the log book</button>
                <transition name="fade">
                  <p v-if="logNotice" class="lognote" role="status">Thanks! The log book isn't connected yet, so your comment wasn't saved. Check back soon.</p>
                </transition>
              </form>
              <div class="logentries">
                <article v-for="(e,i) in logbook" :key="i" class="logentry">
                  <h3>{{ e.name }}</h3><p>{{ e.message }}</p><small>{{ e.date }}</small>
                </article>
                <div v-if="!logbook.length" class="logempty ph"><span class="pix">No entries yet</span><small>Signed comments will show up here</small></div>
              </div>
            </div>
          </section>
        </div>

        <!-- ========== GALLERY (right column) ========== -->
        <aside class="gallery reveal" aria-label="Photo gallery">
          <h2 class="sec-title">Gallery</h2>
          <div class="gal">
            <figure v-for="(g,i) in gallery" :key="g.src" class="gfig" :style="{'--i':i}">
              <button class="gbtn" :style="{'--r':g.ratio}" :disabled="failed[g.src]" :aria-label="'Enlarge photo: '+g.caption" @click="lightbox=g">
                <img v-if="!failed[g.src]" :src="g.src" :alt="g.caption" loading="lazy" @error="failed[g.src]=true">
                <span v-else class="ph"><span class="pix">Add photo</span><small>{{ g.src }}</small></span>
              </button>
              <figcaption>{{ g.caption }}</figcaption>
            </figure>
          </div>
        </aside>
      </div>
    </main>

    <transition name="fade">
      <div v-if="lightbox" class="lightbox" @click="lightbox=null">
        <figure><img :src="lightbox.src" :alt="lightbox.caption"><figcaption>{{ lightbox.caption }}</figcaption></figure>
      </div>
    </transition>
  `,
  setup() {
    // ================= DATA: edit these =================
    const nameLines = ['KURT', 'FERRER'];

    const jit = n => ({ transform: `translateY(${((n*53)%7-3)*2}px) rotate(${((n*37)%9-4)*1.4}deg)` });

    const G = 'text-anchor="middle" font-family="Londrina Solid, Impact, sans-serif" font-weight="900" fill="#2b2a0c" stroke="none"';
    const langs = [
      { name:'JavaScript', svg:`<rect x="8" y="8" width="32" height="32" rx="4"/><text x="24" y="33" font-size="19" ${G}>JS</text>` },
      { name:'HTML', svg:`<path d="M10 8h28l-2.5 28L24 41 12.5 36z"/><text x="24" y="31" font-size="19" ${G}>5</text>` },
      { name:'CSS', svg:`<path d="M10 8h28l-2.5 28L24 41 12.5 36z"/><text x="24" y="31" font-size="19" ${G}>3</text>` },
      { name:'Python', svg:`<rect x="9" y="7" width="22" height="22" rx="9"/><rect x="17" y="19" width="22" height="22" rx="9"/><circle cx="17" cy="15" r="2" fill="#2b2a0c" stroke="none"/><circle cx="31" cy="33" r="2" fill="#2b2a0c" stroke="none"/>` },
    ];

    // EDUCATION card: one row each. 
    const education = [
      { when:'Currently 2nd year', program:'BS Computer Science (BSCS-CF)', school:'Asia Pacific College' },
      { when:'Graduated', program:'Senior High School, STEM-IT', school:'Asia Pacific College' },
      { when:'Graduated', program:'Junior High School', school:'Domini Angelicus Integrated School' }
    ];

    // IT experience: each entry can have as many bars as you like ({ label, text })
    const heroes = [
      { name:'JavaScript', short:'JS', color:'#9caf88', icon:'<polygon points="24,6 29.5,18 42,19.5 32.5,28 35.5,41 24,34.5 12.5,41 15.5,28 6,19.5 18.5,18"/>',
        bars:[ { label:'Built', text:'Terminal programs and simple JS exercises.' }, { label:'Comfortable with', text:'Simple programs and loops.' }, { label:'Learning', text:'This site: tabs, albums, animations.' } ] },
      { name:'HTML', short:'HTML', color:'#c8c26a', icon:'<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5"/><path d="M24 4v8M24 36v8M4 24h8M36 24h8"/>',
        bars:[ { label:'Built', text:'Many basic and simple websites.' }, { label:'Comfortable with', text:'Creating basic pages with dynamic content.' }, { label:'Learning', text:'Other frameworks that pair with HTML.' } ] },
      { name:'CSS', short:'CSS', color:'#5fbfa0', icon:'<circle cx="24" cy="24" r="17"/><path d="M24 8L33.4 36.9L8.8 19.1H39.2L14.6 36.9Z"/>',
        bars:[ { label:'Built', text:'Simple page designs.' }, { label:'Comfortable with', text:'Designing simple page layouts, designs, and colour schemes.' }, { label:'Learning', text:'Modern page layouts and designs.' } ] },
      { name:'Python / Django', short:'PY', color:'#d6e2c0', icon:'<path d="M19 6h10v13h13v10H29v13H19V29H6V19h13z"/>',
        bars:[ { label:'Built', text:'Terminal programs, a sorting program that uses ResNet50, sorting algorithims, and simple programs.' }, { label:'Comfortable with', text:'Frameworks, simple programs, and sorting algorithms.' }, { label:'Learning', text:'More frameworks.' } ] },
    ];

    // Hobbies: put each photo in the introduction/img/ folder using the file name in `img`.
    const shop = [
      { id:'games', label:'Games', color:'var(--sage)', items:[
        { name:'Deadlock',      text:'Hero shooter / MOBA mashup. Pls play with me!.', img:'img/deadlock.jpg' },
        { name:'Warframe',      text:'100 hours in and you just finished the tutorial.', img:'img/warframe.jpg' },
        { name:'Disco Elysium', text:`VOLITION [Easy: Success] - "No. This is somewhere to be. This is all you have, but it's still something. Streets and sodium lights. The sky, the world. You're still alive."`, img:'img/disco-elysium.jpg' } ] },
      { id:'music', label:'Music', color:'var(--olive)', items:[
        { name:'Bass guitar', text:'Holding down the low end and slapping da bass.', img:'img/bass.jpg' } ] },
      { id:'models', label:'Models', color:'var(--mint)', items:[
        { name:'MG Wing Gundam Zero EW Ver.Ka', img:'img/gundam1.jpg' },
        { name:'MG & HG Vidar', img:'img/gundam2.jpg' },
        { name:'MG Gundam Heavyarms', img:'img/gundam3.jpg' } ] },
    ];

    // Gallery (right column): same idea. `ratio` is the shape of the photo box (width/height).
    const gallery = [
      { src:'img/gallery1.jpg', caption:'Me somewhere in QC', ratio:'4/5' },
      { src:'img/gallery2.jpg', caption:'Takbo by hanaXD playing in the car', ratio:'1/1' },
      { src:'img/gallery3.jpg', caption:'Practicing in the bandroom', ratio:'3/4' },
      { src:'img/gallery4.jpg', caption:'Cat spotted in Taytay', ratio:'4/3' },
      { src:'img/gallery5.jpg', caption:'Me again but in .5', ratio:'4/5' },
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

    const socials = [
      { name:'Instagram',   handle:'@ferret.flac', url:'https://www.instagram.com/ferret.flac', color:'var(--sage)',
        icon:'<rect x="8" y="8" width="32" height="32" rx="10"/><circle cx="24" cy="24" r="8"/><circle cx="34" cy="14" r="1.5" fill="currentColor"/>' },
      { name:'Spotify',     handle:'Maquee06', url:'https://open.spotify.com/user/iarqqsezm1ohy8supktqmhny7?si=3234f67e43dd450a', color:'var(--olive)',
        icon:'<circle cx="24" cy="24" r="17"/><path d="M13 19c8-3 16-2 22 2M15 26c6-2 12-1 17 2M17 32c4-1.5 8-1 12 1.5"/>' },
      { name:'Apple Music', handle:'Aki Ferrer', url:'https://music.apple.com/profile/ferretflac', color:'var(--mint)',
        icon:'<path d="M19 34V12l16-4v22"/><circle cx="15" cy="34" r="5"/><circle cx="31" cy="30" r="5"/>' },
      { name:'Steam',       handle:'Maquee06', url:'https://steamcommunity.com/id/Maquee06', color:'var(--olive)',
        icon:'<circle cx="24" cy="24" r="17"/><circle cx="29" cy="19" r="5"/><circle cx="18" cy="30" r="3.5"/><path d="M20.5 27.5L27 22"/>' },
      { name:'GitHub',      handle:'@Maquee06', url:'https://github.com/Maquee06', color:'var(--sage)',
        icon:'<circle cx="16" cy="12" r="4"/><circle cx="16" cy="36" r="4"/><circle cx="34" cy="20" r="4"/><path d="M16 16v16M34 24c0 8-10 6-18 8"/>' },
      { name:'LinkedIn',    handle:'Kurt Ferrer', url:'https://www.linkedin.com/in/kurtferrer', color:'var(--pale)',
        icon:'<rect x="8" y="8" width="32" height="32" rx="5"/><path d="M16 21v11M16 15v.5M23 32V21m0 5c0-3 2-5 5-5s4 2 4 5v6"/>' },
    ];
    // TOP BAR links: `id` must match a section id in index.html, `label` is the text shown
    const sections = [{id:'education',label:'Education'},{id:'skills',label:'IT'},{id:'hobbies',label:'Hobbies'},{id:'music',label:'Albums'},{id:'links',label:'Find me'},{id:'logbook',label:'Log book'}];
    // ====================================================

    const active = ref(0);
    const tab = ref('games');
    const currentTab = computed(() => shop.find(t => t.id === tab.value));
    const openAlbum = ref(null);
    const lightbox = ref(null);
    // LOG BOOK (placeholder):
    const logbook = [];
    const logName = ref(''), logMsg = ref(''), logNotice = ref(false);
    function signLog() {
      logNotice.value = true;
      setTimeout(() => { logNotice.value = false; }, 7000);
    }

    const failed = reactive({});   // image paths that could not load -> show a placeholder

    onMounted(() => {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));

      addEventListener('keydown', e => {
        if (e.key === 'Escape') lightbox.value = null;
        const n = parseInt(e.key, 10); if (n >= 1 && n <= heroes.length) active.value = n - 1;
      });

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

    return { nameLines, jit, langs, education, heroes, shop, gallery, albums, socials, sections, active, tab, currentTab, openAlbum, lightbox, failed, logbook, logName, logMsg, logNotice, signLog };
  }
}).mount('#app');