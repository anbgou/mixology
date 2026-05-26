document.addEventListener('DOMContentLoaded', () => {

  /* =============================================
     1. THEME TOGGLE
  ============================================= */
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('mx-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  if (themeToggle) updateToggleLabel(saved);

  function updateToggleLabel(theme) {
    const icon  = themeToggle.querySelector('.toggle-icon');
    const label = themeToggle.querySelector('.toggle-label');
    icon.textContent  = theme === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }
  if (themeToggle) themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('mx-theme', next);
    updateToggleLabel(next);
  });

  /* =============================================
     2. CUSTOM CURSOR
  ============================================= */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && window.matchMedia('(pointer:fine)').matches) {
    let mx=0,my=0,rx=0,ry=0;
    document.addEventListener('mousemove', e => {
      mx=e.clientX; my=e.clientY;
      dot.style.transform=`translate(${mx}px,${my}px) translate(-50%,-50%)`;
    });
    (function tick() {
      rx+=(mx-rx)*.14; ry+=(my-ry)*.14;
      ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(tick);
    })();
    document.querySelectorAll('a,button,input,select,textarea,.card,label').forEach(el => {
      el.addEventListener('mouseenter',()=>ring.classList.add('is-hovering'));
      el.addEventListener('mouseleave',()=>ring.classList.remove('is-hovering'));
    });
    document.addEventListener('mouseleave',()=>{ dot.style.opacity='0'; ring.style.opacity='0'; });
    document.addEventListener('mouseenter',()=>{ dot.style.opacity='1'; ring.style.opacity='1'; });
  }

  /* =============================================
     3. SCROLL REVEAL
  ============================================= */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold:.12, rootMargin:'0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* =============================================
     4. BACK TO TOP
  ============================================= */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY>400), {passive:true});
    btt.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  }

  /* =============================================
     5. ANIMATED COUNTERS (hero stats)
  ============================================= */
  function animCounter(el, target, dur=1600) {
    const start = performance.now();
    (function update(now) {
      const p = Math.min((now-start)/dur,1);
      const e = 1-Math.pow(1-p,3);
      el.textContent = Math.floor(e*target).toString();
      if(p<1) requestAnimationFrame(update);
      else el.textContent = target.toString();
    })(start);
  }
  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        document.querySelectorAll('.stat-number[data-target]').forEach(el =>
          animCounter(el, parseFloat(el.dataset.target)));
        entries[0].target && entries[0].target._obs && entries[0].target._obs.disconnect();
      }
    });
  }, {threshold:.5}).observe(statsEl);

  /* =============================================
     6. COCKTAIL DATA  (структуровані рецепти)
     Кожен інгредієнт: { amount, unit, name }
     amount=null  — якісний (garnish, ice тощо)
  ============================================= */
  const COCKTAILS = {
    'negroni': {
      name:'Negroni', spirit:'Gin',
      image:'https://images.unsplash.com/photo-1651877546976-ab61bf889b68?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:45,unit:'ml',name:'London Dry Gin'},
        {amount:30,unit:'ml',name:'Campari'},
        {amount:30,unit:'ml',name:'Sweet Red Vermouth'},
        {amount:null,unit:null,name:'Large ice cube'},
        {amount:null,unit:null,name:'Orange peel (garnish)'},
      ],
      instructions:[
        'Combine gin, Campari, and vermouth in a mixing glass.',
        'Fill with ice and stir for 30 seconds until well chilled.',
        'Strain into a rocks glass over a large ice cube.',
        'Express orange peel over the glass and use as garnish.',
      ]
    },
    'old fashioned': {
      name:'Old Fashioned', spirit:'Whiskey',
      image:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop',
      ingredients:[
        {amount:60,unit:'ml',name:'Bourbon or Rye Whiskey'},
        {amount:5,unit:'ml',name:'Simple Syrup'},
        {amount:2,unit:'dashes',name:'Angostura Bitters'},
        {amount:1,unit:'dash',name:'Orange Bitters'},
        {amount:null,unit:null,name:'Orange twist & cherry (garnish)'},
      ],
      instructions:[
        'Place the sugar cube in a rocks glass and saturate with bitters.',
        'Add a splash of water and muddle until dissolved.',
        'Fill the glass with large ice cubes and add the whiskey.',
        'Stir gently to combine and chill, about 20 seconds.',
        'Garnish with an orange twist and a cherry.',
      ]
    },
    'mojito': {
      name:'Mojito', spirit:'Rum',
      image:'https://images.unsplash.com/photo-1609345265499-2133bbeb6ce5?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:60,unit:'ml',name:'White Rum'},
        {amount:30,unit:'ml',name:'Fresh Lime Juice'},
        {amount:20,unit:'ml',name:'Simple Syrup'},
        {amount:10,unit:'leaves',name:'Fresh Mint Leaves'},
        {amount:null,unit:null,name:'Soda Water (top up)'},
        {amount:null,unit:null,name:'Lime wedge & mint (garnish)'},
      ],
      instructions:[
        "Gently muddle mint leaves with simple syrup — press, don't tear.",
        'Add lime juice and fill halfway with crushed ice.',
        'Pour rum over the ice and stir to combine.',
        'Top with soda water and more crushed ice to fill.',
        'Garnish with a lime wedge and a slap of fresh mint.',
      ]
    },
    'margarita': {
      name:'Margarita', spirit:'Tequila',
      image:'https://images.unsplash.com/photo-1648231836084-ef9ab0c7225c?q=80&w=1170&auto=format&fit=crop',
      ingredients:[
        {amount:60,unit:'ml',name:'Blanco Tequila'},
        {amount:30,unit:'ml',name:'Triple Sec (Cointreau)'},
        {amount:30,unit:'ml',name:'Fresh Lime Juice'},
        {amount:10,unit:'ml',name:'Agave Syrup'},
        {amount:null,unit:null,name:'Flaked Salt (rim)'},
        {amount:null,unit:null,name:'Lime wheel (garnish)'},
      ],
      instructions:[
        'Rub a lime wedge around the rim and dip in flaked salt.',
        'Combine tequila, Cointreau, lime juice, and agave in a shaker.',
        'Add ice and shake vigorously for 12–15 seconds.',
        'Double strain into the prepared glass.',
        'Garnish with a lime wheel on the rim.',
      ]
    },
    'espresso martini': {
      name:'Espresso Martini', spirit:'Vodka',
      image:'https://images.unsplash.com/photo-1676471793068-0db319151c3a?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:50,unit:'ml',name:'Premium Vodka'},
        {amount:35,unit:'ml',name:'Fresh Espresso (cooled)'},
        {amount:20,unit:'ml',name:'Coffee Liqueur (Kahlúa)'},
        {amount:10,unit:'ml',name:'Simple Syrup'},
        {amount:null,unit:null,name:'3 Coffee Beans (garnish)'},
      ],
      instructions:[
        'Brew espresso and let it cool slightly.',
        'Combine vodka, espresso, Kahlúa, and syrup in a shaker.',
        'Add plenty of ice and shake very hard for 15 seconds.',
        'Double strain into a chilled coupe glass.',
        'Float three coffee beans in the center of the foam.',
      ]
    },
    'whiskey sour': {
      name:'Whiskey Sour', spirit:'Whiskey',
      image:'https://images.unsplash.com/photo-1713720441159-466472b29b54?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:60,unit:'ml',name:'Bourbon Whiskey'},
        {amount:30,unit:'ml',name:'Fresh Lemon Juice'},
        {amount:20,unit:'ml',name:'Simple Syrup'},
        {amount:1,unit:'',name:'Egg White (optional, for foam)'},
        {amount:null,unit:null,name:'Angostura Bitters & cherry (garnish)'},
      ],
      instructions:[
        'Dry shake all ingredients without ice for 10 seconds to emulsify.',
        'Add ice and shake vigorously for another 12 seconds.',
        'Strain into a rocks glass over a large ice cube.',
        'Dot a few drops of Angostura bitters on the foam.',
        'Drag a cocktail pick through the drops for a decorative pattern.',
      ]
    },
    'aperol spritz': {
      name:'Aperol Spritz', spirit:'Prosecco',
      image:'https://images.unsplash.com/photo-1693761997828-03002585085f?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:90,unit:'ml',name:'Prosecco'},
        {amount:60,unit:'ml',name:'Aperol'},
        {amount:30,unit:'ml',name:'Soda Water'},
        {amount:null,unit:null,name:'Large ice cubes'},
        {amount:null,unit:null,name:'Orange slice (garnish)'},
      ],
      instructions:[
        'Fill a large wine glass with plenty of ice cubes.',
        'Pour in the Aperol first, then the Prosecco.',
        'Top with a splash of soda water.',
        'Gently stir once to preserve the bubbles.',
        'Garnish with a half-slice of orange.',
      ]
    },
    'cosmopolitan': {
      name:'Cosmopolitan', spirit:'Vodka',
      image:'https://plus.unsplash.com/premium_photo-1721929720453-f2b51d5b6e9d?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:45,unit:'ml',name:'Citrus Vodka'},
        {amount:15,unit:'ml',name:'Cointreau'},
        {amount:30,unit:'ml',name:'Cranberry Juice'},
        {amount:15,unit:'ml',name:'Fresh Lime Juice'},
        {amount:null,unit:null,name:'Flamed Orange Peel (garnish)'},
      ],
      instructions:[
        'Combine vodka, Cointreau, cranberry juice, and lime juice in a shaker.',
        'Add ice and shake vigorously for 10–12 seconds.',
        'Double strain into a chilled martini glass.',
        'Briefly flame an orange peel over the glass for aroma.',
        'Drop or rest the peel on the rim as garnish.',
      ]
    },
    'mai tai': {
      name:'Mai Tai', spirit:'Rum',
      image:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop',
      ingredients:[
        {amount:45,unit:'ml',name:'Aged Dark Rum'},
        {amount:15,unit:'ml',name:'White Rum (float)'},
        {amount:25,unit:'ml',name:'Fresh Lime Juice'},
        {amount:15,unit:'ml',name:'Orange Curaçao'},
        {amount:15,unit:'ml',name:'Orgeat Syrup'},
        {amount:null,unit:null,name:'Mint sprig & lime wheel (garnish)'},
      ],
      instructions:[
        'Combine aged rum, lime juice, Curaçao, and orgeat in a shaker.',
        'Add crushed ice and shake briefly, about 5 seconds.',
        'Pour unstrained into a tiki mug or rocks glass.',
        'Float white rum over the back of a spoon on top.',
        'Garnish with a mint sprig, lime wheel, and umbrella.',
      ]
    },
    'bloody mary': {
      name:'Bloody Mary', spirit:'Vodka',
      image:'https://images.unsplash.com/photo-1541546339599-ecdbfcf77378?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:50,unit:'ml',name:'Vodka'},
        {amount:120,unit:'ml',name:'Tomato Juice'},
        {amount:15,unit:'ml',name:'Fresh Lemon Juice'},
        {amount:2,unit:'dashes',name:'Worcestershire Sauce'},
        {amount:2,unit:'dashes',name:'Tabasco'},
        {amount:null,unit:null,name:'Salt, Pepper, Celery Salt'},
        {amount:null,unit:null,name:'Celery & lemon (garnish)'},
      ],
      instructions:[
        'Rim a highball glass with celery salt.',
        'Combine vodka, tomato juice, lemon juice, Worcestershire, and Tabasco in a shaker.',
        'Season with salt, pepper, and a pinch of horseradish if desired.',
        'Roll gently between the shaker and glass twice — do not shake.',
        'Fill with ice, garnish with celery and lemon.',
      ]
    },
    'piña colada': {
      name:'Piña Colada', spirit:'Rum',
      image:'https://plus.unsplash.com/premium_photo-1720446087838-bc14e8ce1f4b?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:60,unit:'ml',name:'White Rum'},
        {amount:60,unit:'ml',name:'Coconut Cream'},
        {amount:90,unit:'ml',name:'Fresh Pineapple Juice'},
        {amount:null,unit:null,name:'1 Cup Crushed Ice'},
        {amount:null,unit:null,name:'Pineapple slice & cherry (garnish)'},
      ],
      instructions:[
        'Add rum, coconut cream, and pineapple juice to a blender.',
        'Add a generous cup of crushed ice.',
        'Blend on high for 20–25 seconds until smooth and creamy.',
        'Pour into a chilled hurricane or tiki glass.',
        'Garnish with pineapple slice, cherry, and a paper straw.',
      ]
    },
    'dark and stormy': {
      name:'Dark and Stormy', spirit:'Rum',
      image:'https://images.unsplash.com/photo-1643660090242-6a7322d18be9?w=600&auto=format&fit=crop&q=60',
      ingredients:[
        {amount:60,unit:'ml',name:"Gosling's Dark Rum"},
        {amount:150,unit:'ml',name:'Spicy Ginger Beer'},
        {amount:15,unit:'ml',name:'Fresh Lime Juice'},
        {amount:null,unit:null,name:'Lime wheel & ginger (garnish)'},
      ],
      instructions:[
        'Fill a highball glass with ice cubes.',
        'Pour in the ginger beer and lime juice.',
        'Gently pour the dark rum over the back of a bar spoon to float on top.',
        'Do not stir — the layered look is part of the presentation.',
        'Garnish with a lime wheel and crystallised ginger.',
      ]
    },
  };

  /* =============================================
     7. FILTER LOGIC (з анімацією)
  ============================================= */
  function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('#cocktail-grid .card').forEach(card => {
          const cat = (card.querySelector('.badge')||{}).textContent||'';
          const matches = f==='all' || cat.toLowerCase()===f;
          if (!matches) {
            card.classList.add('fade-out');
            setTimeout(()=>{ card.classList.add('is-hidden'); card.classList.remove('fade-out'); },250);
          } else {
            card.classList.remove('is-hidden');
            card.classList.add('fade-in');
            setTimeout(()=>card.classList.remove('fade-in'),300);
          }
        });
      });
    });
  }
  initFilters();

  /* =============================================
     8. RECIPE MODAL — відкриття / закриття
  ============================================= */
  const recipeModal = document.getElementById('recipe-modal');
  const cocktailGrid = document.getElementById('cocktail-grid');
  let currentCocktail = null;

  function openModal(name) {
    const key  = name.toLowerCase();
    const data = COCKTAILS[key];
    if (!data || !recipeModal) return;
    currentCocktail = data;

    document.getElementById('modal-img').src = data.image;
    document.getElementById('modal-img').alt = data.name;
    document.getElementById('modal-title').textContent = data.name;
    document.getElementById('modal-badge').textContent = data.spirit;

    // recipe tab
    const ing = document.querySelector('.ingredients-list');
    if (ing) ing.innerHTML = data.ingredients.map(i =>
      `<li>${i.amount!=null ? (formatAmt(i.amount,1)+' '+(i.unit||'')+' ').trim()+' ' : ''}${i.name}</li>`
    ).join('');
    const steps = document.querySelector('.instructions-list');
    if (steps) steps.innerHTML = data.instructions.map(s=>`<li>${s}</li>`).join('');

    // reset calculator
    resetCalc(data);

    // activate recipe tab
    switchTab('recipe');

    recipeModal.classList.add('is-active');
    document.body.style.overflow='hidden';
  }

  function closeModal() {
    if (!recipeModal) return;
    recipeModal.classList.remove('is-active');
    document.body.style.overflow='';
  }

  if (cocktailGrid) cocktailGrid.addEventListener('click', e => {
    if (e.target.classList.contains('view-detail')) {
      const card = e.target.closest('.card');
      const name = card ? card.querySelector('.card-info h3').textContent : '';
      openModal(name);
    }
  });

  const closeBtn = document.querySelector('.modal-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (recipeModal) recipeModal.addEventListener('click', e=>{ if(e.target===recipeModal) closeModal(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

  /* =============================================
     9. MODAL TABS
  ============================================= */
  function switchTab(id) {
    document.querySelectorAll('.modal-tab').forEach(t=>t.classList.toggle('active', t.dataset.tab===id));
    document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active', p.dataset.panel===id));
  }
  document.querySelectorAll('.modal-tab').forEach(t=>{
    t.addEventListener('click', ()=>switchTab(t.dataset.tab));
  });

  /* =============================================
     10. CALCULATOR
  ============================================= */
  let calcServings = 1;
  let calcMode = 'guests'; // 'guests' | 'ml'

  const slider      = document.getElementById('calc-slider');
  const stepperVal  = document.getElementById('calc-stepper-val');
  const stepperMinus = document.getElementById('calc-stepper-minus');
  const stepperPlus  = document.getElementById('calc-stepper-plus');
  const unitLabel   = document.getElementById('calc-unit-label');
  const totalVal    = document.getElementById('calc-total-value');
  const ingContainer = document.getElementById('calc-ingredients');
  const modeBtns    = document.querySelectorAll('.calc-mode-btn');
  const glassPath   = document.getElementById('glass-liquid');

  // mode buttons
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      calcMode = btn.dataset.mode;
      modeBtns.forEach(b=>b.classList.toggle('active', b.dataset.mode===calcMode));
      if (calcMode === 'guests') {
        slider.min=1; slider.max=20; slider.step=1;
        calcServings=Math.min(Math.max(calcServings,1),20);
      } else {
        slider.min=50; slider.max=1000; slider.step=10;
        calcServings=Math.min(Math.max(calcServings*100,50),1000);
      }
      updateSlider();
      updateCalc();
      updateUnitLabel();
    });
  });

  // slider input
  if (slider) slider.addEventListener('input', () => {
    calcServings = parseFloat(slider.value);
    updateCalc();
    updateStepperDisplay();
    updateUnitLabel();
  });

  // stepper
  if (stepperMinus) stepperMinus.addEventListener('click', () => {
    const step = calcMode==='guests' ? 1 : 10;
    const min  = calcMode==='guests' ? 1 : 50;
    calcServings = Math.max(calcServings - step, min);
    updateSlider();
    updateCalc();
    bumpStepper();
  });
  if (stepperPlus) stepperPlus.addEventListener('click', () => {
    const step = calcMode==='guests' ? 1 : 10;
    const max  = calcMode==='guests' ? 20 : 1000;
    calcServings = Math.min(calcServings + step, max);
    updateSlider();
    updateCalc();
    bumpStepper();
  });

  function bumpStepper() {
    if (!stepperVal) return;
    stepperVal.classList.remove('bump');
    void stepperVal.offsetWidth;
    stepperVal.classList.add('bump');
  }

  function updateSlider() {
    if (!slider) return;
    slider.value = calcServings;
    const min=parseFloat(slider.min), max=parseFloat(slider.max);
    const pct = ((calcServings-min)/(max-min))*100;
    slider.style.setProperty('--fill', pct+'%');
  }

  function updateStepperDisplay() {
    if (stepperVal) stepperVal.textContent = calcServings;
  }

  function updateUnitLabel() {
    if (!unitLabel) return;
    if (calcMode==='guests') {
      unitLabel.textContent = calcServings===1 ? 'guest' : 'guests';
    } else {
      unitLabel.textContent = 'ml target';
    }
  }

  function getMultiplier(data) {
    if (calcMode==='guests') return calcServings;
    // ml mode: find base total ml, then scale to target
    const baseMl = data.ingredients.reduce((s,i)=>i.unit==='ml'?s+i.amount:s, 0);
    return baseMl>0 ? calcServings/baseMl : 1;
  }

  function formatAmt(val, mult) {
    const n = val * mult;
    if (n < 1)   return (Math.round(n*10)/10).toString();
    if (n < 10)  return (Math.round(n*2)/2).toFixed(1).replace('.0','');
    return Math.round(n).toString();
  }

  function resetCalc(data) {
    calcServings = 1;
    calcMode = 'guests';
    modeBtns.forEach(b=>b.classList.toggle('active', b.dataset.mode==='guests'));
    if (slider) { slider.min=1; slider.max=20; slider.step=1; slider.value=1; slider.style.setProperty('--fill','0%'); }
    updateStepperDisplay();
    updateUnitLabel();
    buildCalcRows(data);
    updateCalc(false);
  }

  function buildCalcRows(data) {
    if (!ingContainer) return;
    ingContainer.innerHTML = '';
    // max ml-amount to scale bars
    const maxAmt = Math.max(...data.ingredients.filter(i=>i.amount!=null&&i.unit==='ml').map(i=>i.amount), 1);
    data.ingredients.forEach((ing, idx) => {
      const isML = ing.unit==='ml';
      const barPct = (ing.amount!=null && isML) ? (ing.amount/maxAmt)*100 : 0;
      const row = document.createElement('div');
      row.className = 'calc-ing-row' + (ing.amount==null?' non-measurable':'');
      row.dataset.idx = idx;
      row.innerHTML = `
        <div class="calc-ing-top">
          <span class="calc-ing-name">${ing.name}</span>
          <span class="calc-ing-amount" id="ing-amt-${idx}">
            ${ing.amount!=null ? formatAmt(ing.amount,1)+(ing.unit?' '+ing.unit:'') : '—'}
          </span>
        </div>
        ${ing.amount!=null ? `<div class="calc-bar-track"><div class="calc-bar-fill" id="ing-bar-${idx}" style="width:${barPct}%"></div></div>` : ''}`;
      ingContainer.appendChild(row);
    });
  }

  function updateCalc(animate=true) {
    if (!currentCocktail) return;
    const data = currentCocktail;
    const mult = getMultiplier(data);
    const maxAmt = Math.max(...data.ingredients.filter(i=>i.amount!=null&&i.unit==='ml').map(i=>i.amount*mult), 1);

    data.ingredients.forEach((ing, idx) => {
      if (ing.amount == null) return;
      const el  = document.getElementById(`ing-amt-${idx}`);
      const bar = document.getElementById(`ing-bar-${idx}`);
      if (!el) return;

      const newTxt = formatAmt(ing.amount, mult) + (ing.unit?' '+ing.unit:'');
      if (el.textContent.trim() !== newTxt && animate) {
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
      }
      el.textContent = newTxt;

      if (bar && ing.unit==='ml') {
        const barPct = (ing.amount*mult/maxAmt)*100;
        bar.style.width = Math.min(barPct,100)+'%';
      }
    });

    // total volume
    const totalMl = data.ingredients.reduce((s,i) => (i.unit==='ml'&&i.amount!=null) ? s+i.amount*mult : s, 0);
    if (totalVal) {
      const newTotal = Math.round(totalMl)+'ml';
      if (totalVal.textContent !== newTotal && animate) {
        totalVal.classList.remove('flash');
        void totalVal.offsetWidth;
        totalVal.classList.add('flash');
      }
      totalVal.textContent = newTotal;
    }

    // glass fill animation (0%–80% of SVG)
    if (glassPath) {
      const maxMl = calcMode==='guests' ? 200*20 : 1000;
      const pct   = Math.min(totalMl / (calcMode==='guests' ? 200*calcServings||200 : 1000), 1);
      const fillH = Math.round(pct * 52); // max fill height in SVG units
      const y     = 64 - fillH;
      glassPath.setAttribute('y', y);
      glassPath.setAttribute('height', fillH);
    }

    // stepper display
    updateStepperDisplay();
    updateSlider();
  }

  /* =============================================
     11. AUTO CAROUSEL
  ============================================= */
  const track = document.querySelector('.carousel-track');
  if (track) {
    const next=document.querySelector('.next-btn'), prev=document.querySelector('.prev-btn');
    let busy=false, iv=null;
    function slideNext(){
      if(busy)return; busy=true;
      const w=track.firstElementChild.getBoundingClientRect().width;
      track.style.transition='transform .4s ease-in-out';
      track.style.transform=`translateX(-${w}px)`;
      track.addEventListener('transitionend',function h(){
        track.style.transition='none'; track.style.transform='translateX(0)';
        track.appendChild(track.firstElementChild);
        track.removeEventListener('transitionend',h); busy=false;
      });
    }
    function slidePrev(){
      if(busy)return; busy=true;
      const w=track.firstElementChild.getBoundingClientRect().width;
      track.prepend(track.lastElementChild);
      track.style.transition='none'; track.style.transform=`translateX(-${w}px)`;
      setTimeout(()=>{
        track.style.transition='transform .4s ease-in-out'; track.style.transform='translateX(0)';
        track.addEventListener('transitionend',function h(){ track.removeEventListener('transitionend',h); busy=false; });
      },10);
    }
    if(next) next.addEventListener('click',slideNext);
    if(prev) prev.addEventListener('click',slidePrev);
    iv=setInterval(slideNext,3200);
    track.parentElement.addEventListener('mouseenter',()=>clearInterval(iv));
    track.parentElement.addEventListener('mouseleave',()=>{ iv=setInterval(slideNext,3200); });
  }

  /* =============================================
     12. LOGIN FORM
  ============================================= */
  function showErr(el, msg){ el.classList.add('input-error'); const s=document.createElement('span'); s.className='error-text'; s.innerText=msg.toLowerCase(); el.parentNode.appendChild(s); }
  function clearErrs(f){ if(!f)return; f.querySelectorAll('.error-text').forEach(m=>m.remove()); f.querySelectorAll('.input-error').forEach(i=>i.classList.remove('input-error')); }
  const loginForm=document.getElementById('login-form');
  if(loginForm) loginForm.addEventListener('submit',e=>{
    e.preventDefault();
    const u=document.getElementById('username'), p=document.getElementById('password'), err=document.getElementById('login-error');
    err.classList.add('is-hidden'); u.classList.remove('input-error'); p.classList.remove('input-error');
    if(u.value==='andriana'&&p.value==='123456') window.location.href='index.html';
    else { err.classList.remove('is-hidden'); u.classList.add('input-error'); p.classList.add('input-error'); }
  });
  const logoutBtn=document.querySelector('a[href="login.html"]');
  if(logoutBtn) logoutBtn.addEventListener('click',e=>{ if(!window.confirm('Confirm logout?')) e.preventDefault(); });

  /* =============================================
     13. NOTIFICATIONS
  ============================================= */
  function notify(msg, type) {
    const area=document.getElementById('notification-area'); if(!area)return;
    const n=document.createElement('div'); n.className=`notification ${type}`; n.innerText=msg;
    area.appendChild(n);
    setTimeout(()=>n.classList.add('show'),10);
    setTimeout(()=>{ n.classList.remove('show'); setTimeout(()=>n.remove(),300); },3000);
  }

  /* =============================================
     14. USER MANAGEMENT (users.html)
  ============================================= */
  const API='http://127.0.0.1:8000/api/';
  const tbody=document.querySelector('#user-list-section tbody');
  const cModal=document.getElementById('create-user-modal');
  const openBtn=document.getElementById('open-create-dialog');
  const closeDlgBtn=document.getElementById('close-dialog');
  const cForm=cModal?cModal.querySelector('form'):null;
  const editScreen=document.getElementById('edit-user-screen');
  const listSection=document.getElementById('user-list-section');
  const backBtn=document.getElementById('back-to-list');

  async function fetchUsers(){
    if(!tbody)return;
    try{ const r=await fetch(`${API}users/`); if(r.ok){ const us=await r.json(); tbody.innerHTML=''; us.forEach(u=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td>${u.username}</td><td><span class="badge-role ${u.role==='admin'?'role-admin':'role-regular'}">${u.role}</span></td><td><button class="btn-action btn-edit" data-id="${u.id}">Edit</button><button class="btn-action btn-delete" data-id="${u.id}">Delete</button></td>`; tbody.appendChild(tr); }); } }catch(e){}
  }
  if(openBtn&&cModal) openBtn.addEventListener('click',()=>cModal.showModal());
  if(closeDlgBtn) closeDlgBtn.addEventListener('click',()=>{ cModal.close(); if(cForm){cForm.reset();clearErrs(cForm);} });
  if(cForm) cForm.addEventListener('submit',async e=>{
    e.preventDefault();
    const pw=cForm.elements['new-password'],cpw=cForm.elements['confirm-password'],un=cForm.elements['new-username']||cForm.querySelector('input[type=text]');
    clearErrs(cForm); let err=false;
    if(pw.value!==cpw.value){showErr(cpw,'Passwords do not match');err=true;}
    if(pw.value.length<6){showErr(pw,'Too short (min 6)');err=true;}
    if(err){notify('Validation failed','error');return;}
    try{ const r=await fetch(`${API}users/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:un.value,email:`${un.value.toLowerCase()}@email.com`,password:pw.value})}); if(r.ok){notify('User created','success');cModal.close();cForm.reset();fetchUsers();}else notify('Failed','error'); }catch(e){notify('Network error','error');}
  });
  if(tbody) tbody.addEventListener('click',async e=>{
    const{target}=e;
    if(target.classList.contains('btn-delete')){ const id=target.dataset.id,row=target.closest('tr'); if(window.confirm('Delete this user?')){ try{ const r=await fetch(`${API}users/${id}/`,{method:'DELETE'}); if(r.ok||r.status===204){row.style.transition='opacity .3s ease';row.style.opacity='0';setTimeout(()=>{row.remove();notify('Deleted','success');},300);}else notify('Failed','error');}catch(e){notify('Network error','error');} } }
    if(target.classList.contains('btn-edit')){ const id=target.dataset.id,row=target.closest('tr'),u=row.cells[0].innerText,role=row.cells[1].innerText.trim(); listSection.classList.add('is-hidden'); editScreen.classList.remove('is-hidden'); document.getElementById('edit-username-display').innerText=u.toLowerCase(); document.getElementById('edit-username').value=u; document.getElementById('edit-role').value=role.toLowerCase(); editScreen.setAttribute('data-current-id',id); }
  });
  const editForm=editScreen?editScreen.querySelector('form'):null;
  if(editForm) editForm.addEventListener('submit',async e=>{ e.preventDefault(); const id=editScreen.dataset.currentId,u=document.getElementById('edit-username').value; try{ const r=await fetch(`${API}users/${id}/`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:u})}); if(r.ok){notify('Updated','success');editScreen.classList.add('is-hidden');listSection.classList.remove('is-hidden');fetchUsers();}else notify('Failed','error');}catch(e){notify('Network error','error');} });
  if(backBtn) backBtn.addEventListener('click',()=>{ editScreen.classList.add('is-hidden'); listSection.classList.remove('is-hidden'); });
  fetchUsers();

});
