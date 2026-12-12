const { createApp, onMounted } = Vue;

createApp({
  setup() {
    const credits = [
      { title:'Inspiration', items:[
        { text:'Deadlock © Valve Corporation. The hero select screen, item shop and art style inspired this design. Fan project, not affiliated with or endorsed by Valve.', url:'https://www.playdeadlock.com' } ] },
      { title:'Quote', items:[
        { text:'The VOLITION quote in Hobbies is from Disco Elysium, © ZA/UM. All rights belong to ZA/UM.', url:'https://discoelysium.com' } ] },
      { title:'Built with', items:[
        { text:'HTML5, CSS3 and JavaScript' },
        { text:'Vue.js 3 (MIT License), loaded from the jsDelivr CDN', url:'https://vuejs.org' },
        { text:'Hosted on GitHub Pages', url:'https://pages.github.com' } ] },
      { title:'Claude AI', items:[
        { text:'Greatly assisted in the creation of the layout, design, and optimization of this website.', url:'https://claude.ai/share/bd6fffcf-aa3a-451a-8717-4fffe2211798' } ] },
      { title:'Fonts', items:[
        { text:'Londrina Solid by Marcelo Magalhães (SIL Open Font License)', url:'https://fonts.google.com/specimen/Londrina+Solid', label:'Londrina Solid on Google Fonts' },
        { text:'Barlow Condensed by Jeremy Tribby (SIL Open Font License)', url:'https://fonts.google.com/specimen/Barlow+Condensed', label:'Barlow Condensed on Google Fonts' },
        { text:'Served by Google Fonts', url:'https://fonts.google.com' } ] },
      { title:'Images', items:[
        { text:'Game cover art (Deadlock, Warframe, Disco Elysium) belongs to Valve, Digital Extremes and ZA/UM.' },
        { text:'Album covers belong to the artists and their labels.' },
        { text:'Gundam © Sotsu / Sunrise. The model kits are made by Bandai Spirits.' },
        { text:'Personal photos (hero, gallery, bass, Gundam builds): Kurt Ferrer.' } ] },
      { title:'Logos and icons', items:[
        { text:'The language and social icons are simplified drawings inspired by the official logos. The JavaScript, HTML5, CSS3, Python, Instagram, Spotify, Apple Music, LinkedIn, GitHub and Steam names and logos belong to their owners.' } ] },
    ];

    const host = url => new URL(url).hostname.replace(/^www\./, '');

    // background drifts a little with the mouse, like on the main page
    onMounted(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const els = [...document.querySelectorAll('[data-par]')];
      let tx = 0, ty = 0, cx = 0, cy = 0;
      addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
      (function loop() {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) els.forEach(el => { el.style.setProperty('--mx', cx.toFixed(3)); el.style.setProperty('--my', cy.toFixed(3)); });
        requestAnimationFrame(loop);
      })();
    });

    return { credits, host };
  }
}).mount('#app');