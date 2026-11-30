const fmt=n=>Number(n||0).toLocaleString(currentLang==='en'?'en-US':'ar-EG')+(currentLang==='en'?' EGP':' ج.م');
const read=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch(e){return d}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let currentLang=localStorage.getItem('hf_lang')||'ar';
function toast(m){let t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function cart(){return read('hf_cart',[])}
function updateCount(){let n=cart().reduce((s,x)=>s+x.qty,0),formatted=n.toLocaleString(currentLang==='en'?'en-US':'ar-EG');document.querySelectorAll('#cart-count').forEach(x=>x.textContent=formatted)}
function updateWishlistCount(){let n=read('hf_wish',[]).length;document.querySelectorAll('.wishlist-link').forEach(link=>{let badge=link.querySelector('#wishlist-count');if(!badge){badge=document.createElement('span');badge.id='wishlist-count';badge.setAttribute('aria-hidden','true');link.appendChild(badge)}badge.textContent=n.toLocaleString(currentLang==='en'?'en-US':'ar-EG');link.setAttribute('aria-label',currentLang==='en'?`Wishlist, ${n} items`:`المفضلة، عدد المنتجات: ${n}`)})}
function addCart(p){let c=cart(),x=c.find(z=>z.id===p.id),max=Number.isFinite(Number(p.stock))?Number(p.stock):99;if(max<1){toast('المنتج غير متاح حاليًا');return}if(x){if(x.qty>=max){toast('وصلت للحد المتاح من المخزون');return}x.qty++}else c.push({...p,qty:1});write('hf_cart',c);updateCount();toast(currentLang==='en'?'Added to cart':'تمت إضافة المنتج للسلة')}
function addWish(p){let w=read('hf_wish',[]);if(!w.some(x=>x.id===p.id)){w.push(p);write('hf_wish',w);updateWishlistCount();toast(currentLang==='en'?'Added to wishlist':'تمت الإضافة للمفضلة')}else toast(currentLang==='en'?'Already in wishlist':'المنتج موجود بالفعل في المفضلة')}
function setLang(l){if(l===currentLang)return;localStorage.setItem('hf_lang',l);location.reload()}
function getFreeShippingThreshold(){const value=read('hf_settings',{}).freeShipping;if(value===undefined||value===null||value==='')return 1500;const amount=Number(value);return Number.isFinite(amount)&&amount>=0?amount:1500}
function getFreeShippingMessage(){const amount=getFreeShippingThreshold();if(amount===0)return currentLang==='en'?'🚚 Free shipping with no minimum':'🚚 شحن مجاني بدون حد أدنى';const formatted=amount.toLocaleString(currentLang==='en'?'en-US':'ar-EG');return currentLang==='en'?`🚚 Free shipping on orders of EGP ${formatted} or more`:`🚚 شحن مجاني للطلبات بقيمة ${formatted} جنيه أو أكثر`}
function updateFreeShippingContent(){const amount=getFreeShippingThreshold(),formatted=amount.toLocaleString(currentLang==='en'?'en-US':'ar-EG');document.querySelectorAll('[data-free-shipping-copy]').forEach(el=>el.textContent=amount===0?(currentLang==='en'?'Free shipping on every order.':'الشحن مجاني على كل طلب.'):currentLang==='en'?`Free delivery on orders of EGP ${formatted} or more.`:`شحن مجاني للطلبات بقيمة ${formatted} جنيه أو أكثر.`);document.querySelectorAll('.shipping-marquee-group [data-free-shipping]').forEach(el=>el.textContent=getFreeShippingMessage())}
function renderStoreCouponOffers(){const container=document.getElementById('store-coupon-offers');if(!container)return;container.replaceChildren();const coupons=read('hf_coupons',[]).filter(coupon=>coupon&&coupon.active!==false&&typeof coupon.code==='string'&&coupon.code.trim()&&Number.isFinite(Number(coupon.value))&&Number(coupon.value)>0);if(!coupons.length){const empty=document.createElement('span');empty.className='store-coupon-empty';empty.textContent=currentLang==='en'?'No active coupons right now.':'لا توجد أكواد خصم متاحة حاليًا.';container.appendChild(empty);return}coupons.forEach(coupon=>{const offer=document.createElement('span');offer.className='store-coupon-offer';const code=document.createElement('strong');code.textContent=coupon.code.trim().toUpperCase();const discount=document.createElement('span');const value=Number(coupon.value).toLocaleString(currentLang==='en'?'en-US':'ar-EG');discount.textContent=coupon.type==='fixed'?(currentLang==='en'?`Save ${value} EGP`:`خصم ${value} ج.م`):(currentLang==='en'?`${value}% off`:`خصم ${value}٪`);offer.append(code,discount);container.appendChild(offer)})}
const translations={
'الرئيسية':'Home','تسوق':'Shop','الأقسام':'Categories','المساعدة':'Help','كل المنتجات':'All products','الأكثر مبيعًا':'Best sellers','وصل حديثًا':'New arrivals','العروض والخصومات':'Offers & deals','الساعات':'Watches','النظارات':'Sunglasses','النظارات الشمسية':'Sunglasses','الأساور':'Bracelets','السلاسل':'Necklaces','الخواتم':'Rings','الحقائب':'Bags','الكابات':'Caps','السماعات':'Earbuds','تتبع طلبك':'Track your order','حسابي وطلباتي':'My account & orders','قائمة المفضلة':'Wishlist','تسجيل الدخول':'Sign in','ابحث عن ساعة، نظارة، سوار...':'Search by product, feature or color...','ابحث باسم المنتج أو صفته أو لونه...':'Search by name, description, color or material...','🚚 شحن مجاني للطلبات فوق 1500 جنيه':'Free shipping on orders over EGP 1,500','حسابي':'My account','اكتشف مجموعتنا':'Explore our collection','تسوق المجموعة ↙':'Shop collection ↙','كل الأقسام':'All categories','تسوق حسب القسم':'Shop by category','اختار الفئة الأقرب لأسلوبك':'Choose your style','وصل حديثًا':'New arrivals','عرض الكل':'View all','كل مشترياتك في مكان واحد':'All your purchases in one place','منتجات قد تعجبك':'You may also like','أضف للسلة':'Add to cart','اذهب للسلة':'Go to cart','اطلب عبر واتساب':'Order via WhatsApp','اللون':'Color','الكمية':'Quantity','متوفر بالمخزون':'In stock','التوصيل والاستبدال':'Delivery & returns','تفاصيل المنتج':'Product details','المنتجات':'Products','طلباتي':'My orders','بياناتي':'My details','عناويني':'My addresses','الرئيسية':'Home','ابحث عن منتج':'Search products',
'التفاصيل الصغيرة':'Small details','تصنع أسلوبك الكبير.':'Make your style stand out.','تسوق حسب القسم':'Shop by category','اختار الفئة الأقرب لأسلوبك':'Choose the category that fits your style','أناقة في كل لحظة':'Elegance in every moment','حضور مختلف':'A distinctive look','تفاصيل تعبّر عنك':'Details that express you','أحدث اختيارات Hetta':'Latest picks from Hetta','🚚 توصيل للمنزل':'Home delivery','متابعة حالة الطلب خطوة بخطوة بعد ربط شركة الشحن.':'Track your order step by step once shipping is connected.','🔒 تجربة شراء آمنة':'Secure shopping','خيارات دفع متعددة قابلة للربط عند الإطلاق.':'Multiple payment options can be connected before launch.','💬 دعم العملاء':'Customer support','مساعدة قبل الشراء وبعده.':'Help before and after your purchase.','اكتشف مجموعتنا':'Explore our collection','إكسسوارات منتقاة لتناسب كل يوم وكل مناسبة.':'Accessories selected for every day and every occasion.','ترتيب: المقترح':'Sort: Recommended','السعر: الأقل أولًا':'Price: Low to high','السعر: الأعلى أولًا':'Price: High to low','الأعلى تقييمًا':'Top rated','الكل':'All','النظارات':'Sunglasses','سلة المشتريات':'Shopping cart','راجع اختياراتك وأكمل بيانات التوصيل.':'Review your items and enter delivery details.','منتجاتك':'Your items','تعديل الكمية أو حذف المنتجات':'Change quantities or remove items','متابعة التسوق':'Continue shopping','ملخص الطلب':'Order summary','كود الخصم':'Discount code','تطبيق':'Apply','المجموع الفرعي':'Subtotal','الشحن':'Shipping','الخصم':'Discount','الإجمالي':'Total','بيانات التوصيل':'Delivery details','الاسم بالكامل':'Full name','رقم الهاتف':'Phone number','المحافظة':'Governorate','اختر':'Choose','القاهرة':'Cairo','الجيزة':'Giza','الإسكندرية':'Alexandria','أخرى':'Other','المدينة':'City','العنوان بالتفصيل':'Full address','طريقة الدفع':'Payment method','الدفع عند الاستلام':'Cash on delivery','دفع إلكتروني (يحتاج ربط بوابة دفع)':'Online payment (gateway integration required)','إنشاء الطلب التجريبي':'Place demo order','مرحبًا بك في Hetta':'Welcome to Hetta','سجّل الدخول أو أنشئ حسابًا لمتابعة طلباتك.':'Sign in or create an account to track your orders.','إنشاء حساب':'Create account','البريد الإلكتروني':'Email address','كلمة المرور':'Password','تأكيد كلمة المرور':'Confirm password','إظهار كلمة المرور':'Show password','دخول':'Sign in','أو':'Or','متابعة باستخدام Google':'Continue with Google','متابعة باستخدام Facebook':'Continue with Facebook','تسجيل الدخول في هذه النسخة تجريبي محلي، وليس نظام مصادقة آمنًا.':'Sign-in is a local demo in this version, not secure authentication.','إدارة بياناتك وطلباتك وعناوين التوصيل.':'Manage your profile, orders and delivery addresses.','عميل Hetta':'Hetta customer','المفضلة':'Wishlist','تتبع طلب':'Track order','بيانات الحساب':'Account details','الاسم':'Name','حفظ البيانات محليًا':'Save details locally','عناوين التوصيل':'Delivery addresses','يمكن إضافة وحفظ العناوين بعد ربط قاعدة البيانات.':'Saved addresses will be available after database integration.','المنتجات التي حفظتها للعودة إليها.':'Products you saved for later.','منتجاتك المفضلة':'Your wishlist','مسح القائمة':'Clear list','اكتب رقم الطلب لمعرفة آخر حالة مسجلة.':'Enter your order number to view the latest status.','رقم الطلب':'Order number','بحث عن الطلب':'Find order','شكرًا لطلبك من Hetta!':'Thank you for ordering from Hetta!','تم إنشاء طلب تجريبي بنجاح. احتفظ برقم الطلب لمتابعته.':'Your demo order was created. Keep the order number to track it.','العودة للتسوق':'Back to shopping','الصورة الرئيسية':'Main image','التغليف':'Packaging','أسود':'Black','فضي':'Silver','ذهبي':'Gold','متوفر بالمخزون':'In stock','منتجات قد تعجبك':'You may also like','العودة للمتجر':'Back to store','خدمة العملاء':'Customer service','تواصل معنا':'Contact us','إكسسوارات مختارة بعناية، وتفاصيل تكمل أسلوبك. متجر تجريبي قابل للتطوير.':'Carefully selected accessories and details to complete your style. Demo store ready for further development.'};
function applyLanguage(){
 const en=currentLang==='en';document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
 document.querySelectorAll('[data-ar][data-en]').forEach(el=>el.textContent=en?el.dataset.en:el.dataset.ar);
 document.querySelectorAll('#lang-switch').forEach(b=>b.textContent=en?'AR':'EN');
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){let v=n.nodeValue.trim();if(translations[v])n.nodeValue=n.nodeValue.replace(v,en?translations[v]:Object.keys(translations).find(k=>translations[k]===v)||v)}
 document.querySelectorAll('input[placeholder]').forEach(el=>{if(en){if(el.name==='q')el.placeholder='Search by name, description, color or material...';else if(el.placeholder.includes('السعر'))el.placeholder=el.placeholder.includes('من')?'Min price':'Max price';}else if(el.name==='q')el.placeholder='ابحث باسم المنتج أو صفته أو لونه...'});
 document.querySelectorAll('.nav-menu').forEach(x=>x.querySelector('summary').textContent=x.querySelector('summary').dataset[en?'en':'ar']);
 document.querySelectorAll('.product-back').forEach(el=>{const label=en?'Back to New Arrivals':'العودة إلى وصل حديثًا';el.title=label;el.setAttribute('aria-label',label)});
 updateCount();
 updateWishlistCount();
 updateQuickMenuLanguage();
 updateFreeShippingContent();
 renderStoreCouponOffers();
}
async function loadProducts(){if(window.HF_PRODUCTS)return window.HF_PRODUCTS;let r=await fetch('assets/products.json');let base=await r.json();window.HF_PRODUCTS=[...read('hf_admin_products',[]).filter(p=>p.active!==false),...base];return window.HF_PRODUCTS}
function productCard(p){let name=currentLang==='en'?(p.name_en||p.name):p.name,cat=currentLang==='en'?(p.category_en||p.category):p.category,liked=read('hf_wish',[]).some(x=>x.id===p.id),likeLabel=liked?(currentLang==='en'?'Remove from wishlist':'إزالة من المفضلة'):(currentLang==='en'?'Add to wishlist':'إضافة للمفضلة');return `<article class="card product-card"><div class="product-card-tools"><button class="icon-action like-action ${liked?'is-liked':''}" data-product-id="${p.id}" aria-pressed="${liked}" title="${likeLabel}" aria-label="${likeLabel}" onclick='toggleWishById("${p.id}",this)'><span aria-hidden="true">♥</span></button><a class="icon-action" title="تفاصيل المنتج" href="product.html?id=${p.id}">⌕</a></div><span class="tag">${currentLang==='en'?'Hetta pick':'اختيار Hetta'}</span><a class="product-image" href="product.html?id=${p.id}"><img loading="lazy" src="${p.img}" alt="${name}"></a><div class="product-info"><span class="muted" style="font-size:12px">${cat}</span><h3>${name}</h3><div class="stars">★★★★★ <span class="muted">${p.rating||'جديد'}</span></div><div class="price">${fmt(p.price)} ${p.old>p.price?`<span class="old">${fmt(p.old)}</span>`:''}</div><div class="product-actions"><button class="btn sm" onclick='addCartById("${p.id}")'>${currentLang==='en'?'Add to cart':'أضف للسلة'}</button><a class="btn ghost sm" href="product.html?id=${p.id}">تفاصيل المنتج</a></div></div></article>`}
function setupHomeProductsCarousel(products){
 const tracks=[...document.querySelectorAll('.home-products-track')],carousel=document.querySelector('.home-products-carousel'),controls=document.querySelector('.home-products-controls');
 if(!tracks.length||!carousel||!controls)return;
 tracks.forEach((track,row)=>{track.innerHTML=products.filter((_,index)=>index%tracks.length===row).map(productCard).join('')});
 const previous=controls.querySelector('.home-products-prev'),next=controls.querySelector('.home-products-next');
 let indexes=tracks.map(()=>0),timer;
 const visibleCount=()=>window.matchMedia('(max-width: 900px)').matches?2:4;
 const maxIndex=track=>Math.max(0,track.children.length-visibleCount());
 const update=()=>{
  tracks.forEach((track,row)=>{
   indexes[row]=Math.min(indexes[row],maxIndex(track));
   const first=track.firstElementChild;
   if(!first)return;
   const gap=parseFloat(getComputedStyle(track).columnGap)||0;
   track.style.transform=`translateX(${indexes[row]*(row===0?1:-1)*(first.getBoundingClientRect().width+gap)}px)`;
  });
  controls.hidden=tracks.every(track=>maxIndex(track)===0);
 };
 const move=step=>{
  tracks.forEach((track,row)=>{
   const max=maxIndex(track);
   if(max)indexes[row]=(indexes[row]+step+max+1)%(max+1);
  });
  update();
 };
 const stop=()=>{clearInterval(timer);timer=null};
 const start=()=>{
  stop();
  const lightbox=document.getElementById('product-image-lightbox');
  if(tracks.every(track=>maxIndex(track)===0)||document.hidden||lightbox&&!lightbox.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  timer=setInterval(()=>move(1),3000);
 };
 previous?.addEventListener('click',()=>{move(-1);start()});
 next?.addEventListener('click',()=>{move(1);start()});
 carousel.addEventListener('product-image-open',stop);
 carousel.addEventListener('product-image-close',start);
 document.addEventListener('visibilitychange',start);
 window.addEventListener('resize',()=>{update();start()});
 update();
 start();
}
function setupProductImageLightbox(){
 const carousel=document.querySelector('.home-products-carousel'),lightbox=document.getElementById('product-image-lightbox'),image=lightbox?.querySelector('.image-lightbox-image'),closeButton=lightbox?.querySelector('.image-lightbox-close');
 if(!carousel||!lightbox||!image||!closeButton)return;
 let returnFocus=null;
 const close=()=>{
  lightbox.hidden=true;
  document.body.classList.remove('lightbox-open');
  image.removeAttribute('src');
  if(returnFocus?.isConnected)returnFocus.focus();
  carousel.dispatchEvent(new Event('product-image-close'));
 };
 carousel.addEventListener('click',event=>{
  const link=event.target.closest('.product-image');
  if(!link)return;
  const thumbnail=link.querySelector('img');
  if(!thumbnail)return;
  event.preventDefault();
  returnFocus=link;
  image.src=thumbnail.currentSrc||thumbnail.src;
  image.alt=thumbnail.alt;
  lightbox.hidden=false;
  document.body.classList.add('lightbox-open');
  carousel.dispatchEvent(new Event('product-image-open'));
  closeButton.focus();
 });
 closeButton.addEventListener('click',close);
 lightbox.addEventListener('click',event=>{if(event.target===lightbox)close()});
 document.addEventListener('keydown',event=>{
  if(lightbox.hidden)return;
  if(event.key==='Escape')close();
  else if(event.key==='Tab'){event.preventDefault();closeButton.focus()}
 });
}
async function addCartById(id){let p=(await loadProducts()).find(x=>x.id===id);if(p)addCart(p)}
async function addWishById(id){let p=(await loadProducts()).find(x=>x.id===id);if(p)addWish(p)}
async function toggleWishById(id,button){let p=(await loadProducts()).find(x=>x.id===id);if(!p)return;let w=read('hf_wish',[]),wasLiked=w.some(x=>x.id===id),isLiked=!wasLiked;if(wasLiked){write('hf_wish',w.filter(x=>x.id!==id))}else{w.push(p);write('hf_wish',w)}document.querySelectorAll('.like-action').forEach(el=>{if(el.dataset.productId!==id)return;el.classList.toggle('is-liked',isLiked);el.setAttribute('aria-pressed',String(isLiked));let label=isLiked?(currentLang==='en'?'Remove from wishlist':'إزالة من المفضلة'):(currentLang==='en'?'Add to wishlist':'إضافة للمفضلة');el.title=label;el.setAttribute('aria-label',label)});updateWishlistCount();if(!isLiked&&button&&button.closest('#wish-grid')&&typeof draw==='function')draw();toast(isLiked?'تمت الإضافة للمفضلة':'تمت إزالة المنتج من المفضلة')}
function normalizeSearch(v){return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function matchesProduct(p,q){const hay=normalizeSearch([p.name,p.name_en,p.description,p.description_en,p.category,p.category_en,p.keywords,p.keywords_en,p.color,p.material,p.sizes,p.tags,p.features].flat().join(' '));const query=normalizeSearch(q);return query.split(' ').filter(Boolean).every(token=>hay.includes(token))}
function setupSearch(){let input=document.getElementById('site-search'),box=document.getElementById('search-suggestions');if(!input||!box)return;let timer;input.addEventListener('input',()=>{clearTimeout(timer);let q=input.value.trim().toLowerCase();if(q.length<2){box.classList.remove('open');return}timer=setTimeout(async()=>{let ps=await loadProducts();let matches=ps.filter(p=>matchesProduct(p,q)).slice(0,6);box.innerHTML=matches.length?matches.map(p=>`<a href="product.html?id=${p.id}"><img src="${p.img}"><span><b>${currentLang==='en'?(p.name_en||p.name):p.name}</b><small>${currentLang==='en'?(p.description_en||p.description):p.description}</small></span><strong>${fmt(p.price)}</strong></a>`).join(''):`<div class="suggestion-empty">${currentLang==='en'?'No matches. Try a color, material or product description.':'لا توجد نتائج. جرّب البحث باللون أو الخامة أو وصف المنتج.'}</div>`;box.classList.add('open')},120)});document.addEventListener('click',e=>{if(!e.target.closest('.searchbar'))box.classList.remove('open')})}
function setupMobileSearch(){document.querySelectorAll('.mobile-search-toggle').forEach(button=>{const main=button.closest('.header-main'),form=main?.querySelector('.searchbar'),input=form?.querySelector('input[name="q"]');if(!main||!form||!input)return;const restore=()=>{const actions=main.querySelector('.head-actions');if(actions)main.insertBefore(form,actions);else main.append(form)};const close=()=>{form.classList.remove('is-open');main.classList.remove('is-search-open');button.setAttribute('aria-expanded','false');restore()};button.addEventListener('click',()=>{if(form.classList.contains('is-open')){close();return}const marquee=main.parentElement?.querySelector('.shipping-marquee');(marquee||main).insertAdjacentElement('afterend',form);form.classList.add('is-open');main.classList.add('is-search-open');button.setAttribute('aria-expanded','true');input.focus()});form.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus()}});document.addEventListener('click',e=>{if(!form.contains(e.target)&&!button.contains(e.target))close()})})}
function setupAdminGuard(){let page=location.pathname.split('/').pop();if(/^admin(?:-[\w-]+)?\.html$/.test(page)&&page!=='admin-login.html'&&sessionStorage.getItem('hf_admin_session')!=='HF_ADMIN_AUTHENTICATED')location.replace('login.html?next='+encodeURIComponent(page));}

function setupHeaderMenus(){
  // Store navigation menus: remain open after click; close only on outside click or selection.
  document.querySelectorAll('.nav-menu').forEach(menu=>{
    const summary=menu.querySelector('summary');
    summary.addEventListener('click',e=>{
      e.preventDefault();
      const shouldOpen=!menu.open;
      document.querySelectorAll('.nav-menu').forEach(other=>{if(other!==menu)other.open=false});
      menu.open=shouldOpen;
    });
    menu.querySelectorAll('.nav-drop a').forEach(link=>link.addEventListener('click',()=>{menu.open=false}));
  });
  // Account quick menu is available on customer pages only.
  const page=location.pathname.split('/').pop()||'index.html';
  const isAdmin=/^admin(?:-[\w-]+)?\.html$/.test(page);
  const actions=document.querySelector('.head-actions');
  if(actions&&!isAdmin&&!actions.querySelector('.quick-menu-wrap')){
    const wrap=document.createElement('div');wrap.className='quick-menu-wrap';
    wrap.innerHTML=`<button class="quick-menu-trigger" type="button" aria-label="More account options" aria-expanded="false" title="More options">⋮</button>
      <div class="quick-menu-panel" hidden>
        <a href="account.html" data-icon="♙" data-menu-ar="حسابي وبياناتي" data-menu-en="My account">حسابي وبياناتي</a>
        <a href="account.html#orders" data-icon="▤" data-menu-ar="طلباتي" data-menu-en="My orders">طلباتي</a>
        <a href="wishlist.html" data-icon="♡" data-menu-ar="قائمة المفضلة" data-menu-en="Wishlist">قائمة المفضلة</a>
        <a href="track-order.html" data-icon="⌖" data-menu-ar="تتبع طلب" data-menu-en="Track an order">تتبع طلب</a>
        <a href="login.html" data-icon="↪" data-menu-ar="تسجيل الدخول / إنشاء حساب" data-menu-en="Sign in / Create account" data-auth="guest">تسجيل الدخول / إنشاء حساب</a>
        <button type="button" id="hf-menu-logout" data-icon="⇥" data-menu-ar="تسجيل الخروج" data-menu-en="Sign out" data-auth="user" hidden>تسجيل الخروج</button>
        <button type="button" id="hf-menu-language" data-icon="文" data-menu-ar="تغيير اللغة: English" data-menu-en="Change language: العربية">تغيير اللغة: English</button>
      </div>`;
    actions.appendChild(wrap);
    const trigger=wrap.querySelector('.quick-menu-trigger'),panel=wrap.querySelector('.quick-menu-panel');
    const positionPanel=()=>{
      const header=wrap.closest('header'),headerRect=header?.getBoundingClientRect(),triggerRect=trigger.getBoundingClientRect();
      const containerWidth=headerRect?.width||document.documentElement.clientWidth,rtl=getComputedStyle(document.documentElement).direction==='rtl';
      const setHorizontalPosition=(left,width)=>{
        const right=containerWidth-left-width;
        panel.style.setProperty('inset-inline-start',(rtl?right:left)+'px','important');
        panel.style.setProperty('inset-inline-end',(rtl?left:right)+'px','important');
        panel.style.width=width+'px';
      };
      if(window.matchMedia('(max-width: 600px)').matches){
        const marquee=header?.querySelector('.shipping-marquee'),marqueeRect=marquee?.getBoundingClientRect();
        const top=Math.min((marqueeRect?.bottom||triggerRect.bottom)-(headerRect?.top||0)+6,window.innerHeight-120);
        const width=Math.min(290,containerWidth-24),targetLeft=(rtl?triggerRect.left:triggerRect.right-width)-(headerRect?.left||0);
        const left=Math.max(12,Math.min(targetLeft,containerWidth-width-12));
        panel.style.position='fixed';panel.style.top=Math.max(8,top)+'px';
        setHorizontalPosition(left,width);
        panel.style.maxHeight=Math.max(120,Math.min(window.innerHeight-top-12,window.innerHeight*.65))+'px';
        header?.classList.add('quick-menu-open');
        return;
      }
      panel.style.position='fixed';
      panel.style.width='';
      const width=Math.min(Math.max(panel.offsetWidth||235,220),containerWidth-24);
      const targetLeft=(rtl?triggerRect.left:triggerRect.right-width)-(headerRect?.left||0);
      const left=Math.max(12,Math.min(targetLeft,containerWidth-width-12));
      panel.style.top=Math.min(triggerRect.bottom-(headerRect?.top||0)+8,window.innerHeight-80)+'px';
      setHorizontalPosition(left,width);
      panel.style.maxHeight=Math.max(140,window.innerHeight-triggerRect.bottom-20)+'px';
      header?.classList.add('quick-menu-open');
    };
    const close=()=>{panel.hidden=true;wrap.classList.remove('is-open');wrap.closest('header')?.classList.remove('quick-menu-open');trigger.setAttribute('aria-expanded','false')};
    trigger.addEventListener('click',e=>{e.stopPropagation();const opening=panel.hidden;panel.hidden=!opening;wrap.classList.toggle('is-open',opening);trigger.setAttribute('aria-expanded',String(opening));if(opening)requestAnimationFrame(positionPanel)});
    window.addEventListener('resize',()=>{if(!panel.hidden)positionPanel()});
    // Deliberately no mouseleave/focusout close: users can move into the panel and choose an item.
    panel.addEventListener('click',e=>e.stopPropagation());
    document.addEventListener('click',e=>{if(!wrap.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();trigger.focus()}});
    const user=read('hf_demo_user',null)||read('hf_user_session',null)||read('hf_current_user',null)||null;
    wrap.querySelector('[data-auth="guest"]').hidden=!!user;
    wrap.querySelector('[data-auth="user"]').hidden=!user;
    wrap.querySelector('#hf-menu-logout').addEventListener('click',()=>{localStorage.removeItem('hf_demo_user');localStorage.removeItem('hf_user_session');localStorage.removeItem('hf_current_user');localStorage.removeItem('hf_logged_user');close();location.href='index.html'});
    wrap.querySelector('#hf-menu-language').addEventListener('click',()=>{setLang(currentLang==='ar'?'en':'ar');close()});
    updateQuickMenuLanguage();
  }
  document.querySelectorAll('[data-hf-menu-trigger],#hf-quick-menu').forEach(el=>el.remove());
  // Clicking outside a navigation dropdown closes it; clicking inside never causes flicker.
  document.addEventListener('click',e=>{
    if(!e.target.closest('.nav-menu'))document.querySelectorAll('.nav-menu[open]').forEach(menu=>menu.open=false);
  });
}
function updateQuickMenuLanguage(){
 const en=currentLang==='en';
 document.querySelectorAll('.quick-menu-panel [data-menu-ar]').forEach(el=>el.textContent=el.dataset[en?'menuEn':'menuAr']);
 const lang=document.getElementById('hf-menu-language');if(lang)lang.textContent=en?'Change language: العربية':'تغيير اللغة: English';
}

function applyTheme(theme){
  const t=theme||localStorage.getItem('hf_theme')||'dark';
  document.documentElement.setAttribute('data-theme',t);
  document.querySelectorAll('.brand-logo-img').forEach(img=>img.src=img.dataset[t]||img.dataset.dark);
  document.querySelectorAll('.theme-icon').forEach(el=>el.textContent=t==='dark'?'☀':'☾');
  const b=document.getElementById('theme-toggle');if(b)b.setAttribute('aria-label',t==='dark'?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن');
}
function setupTheme(){
  applyTheme();
  const b=document.getElementById('theme-toggle');
  if(b)b.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';localStorage.setItem('hf_theme',next);applyTheme(next)});
}
function setupPageLoader(){
  if(document.getElementById('hf-page-loader'))return;
  const loader=document.createElement('div');loader.id='hf-page-loader';
  const theme=localStorage.getItem('hf_theme')||'dark';
  loader.innerHTML=`<div class="loader-inner"><img class="loader-logo" src="assets/${theme==='dark'?'logo-dark.png':'logo-light.png'}" alt="Hetta Fashion"></div>`;
  document.body.appendChild(loader);
  const hide=()=>{loader.classList.add('is-hidden');setTimeout(()=>loader.remove(),500)};
  if(document.readyState==='complete')setTimeout(hide,350);else window.addEventListener('load',()=>setTimeout(hide,350),{once:true});
  setTimeout(hide,2600);
}
function applyStoreDesign(){
  const d=read('hf_design',{});
  if(d.heroTitle){const h=document.querySelector('.hero h1');if(h)h.textContent=d.heroTitle}
  if(d.buttonText){const cta=document.querySelector('.hero-grid .btn:not(.ghost)');if(cta)cta.textContent=d.buttonText}
  if(d.heroText){const p=document.querySelector('.hero-grid .muted');if(p)p.textContent=d.heroText}
  if(d.categoryTitle){const h=[...document.querySelectorAll('.section-head h2')].find(x=>x.textContent.includes('تسوق حسب القسم'));if(h)h.textContent=d.categoryTitle}
  if(d.categoryText){const p=document.querySelector('.category-grid')?.previousElementSibling?.querySelector('p');if(p)p.textContent=d.categoryText}
  if(d.aboutText){const p=document.querySelector('.about-copy p');if(p)p.textContent=d.aboutText}
  updateFreeShippingContent();
}

function setupShippingMarquee(){
  document.querySelectorAll('.shipping-marquee').forEach(marquee=>{
    if(marquee.querySelector('.shipping-marquee-close'))return;
    const close=document.createElement('button');
    close.type='button';
    close.className='shipping-marquee-close';
    close.setAttribute('aria-label',currentLang==='en'?'Close shipping announcement':'إغلاق شريط الإعلانات');
    close.title=currentLang==='en'?'Close':'إغلاق';
    close.textContent='×';
    close.addEventListener('click',()=>{marquee.hidden=true});
    marquee.appendChild(close);
  });
  document.querySelectorAll('.shipping-marquee-track').forEach(track=>{
    if(track.dataset.loopReady==='true')return;
    const freeShippingMessage=getFreeShippingMessage();
    let hasFreeShippingMessage=false;
    const messages=[...track.children].map(item=>{const message=item.textContent.trim().replace(/^✦\s*/,'');if(/free shipping on orders|شحن مجاني للطلبات/i.test(message)){hasFreeShippingMessage=true;return freeShippingMessage}return message}).filter(Boolean);
    if(!hasFreeShippingMessage)messages.push(freeShippingMessage);
    if(!messages.length)return;
    const makeGroup=(hidden=false)=>{
      const group=document.createElement('div');
      group.className='shipping-marquee-group';
      if(hidden)group.setAttribute('aria-hidden','true');
      messages.forEach(message=>{
        const item=document.createElement('span');
        item.textContent=message;
        if(message===freeShippingMessage)item.dataset.freeShipping='true';
        group.appendChild(item);
      });
      return group;
    };
    track.textContent='';
    track.append(makeGroup(),makeGroup(true));
    track.dataset.loopReady='true';
  });
}

function setupHomeSectionNavigation(){
  const sections=[
    [document.querySelector('.category-grid')?.closest('section'),'shop-by-category'],
    [document.getElementById('new-arrivals'),'new-arrivals'],
    [document.getElementById('service-title')?.closest('.service-section'),'services'],
    [document.getElementById('benefits-title')?.closest('.service-section'),'benefits'],
    [document.querySelector('.about-section'),'about-us']
  ];
  sections.forEach(([section,id])=>{if(section&&!section.id)section.id=id});

  const nav=document.querySelector('.nav');
  if(nav&&!nav.querySelector('.nav-section-link')){
    const divider=document.createElement('span');
    divider.className='nav-section-divider';
    divider.setAttribute('aria-hidden','true');
    nav.appendChild(divider);
    [
      ['new-arrivals','وصل حديثًا','New arrivals'],
      ['services','خدمات هتّا','Services'],
      ['benefits','مميزات Hetta','Hetta benefits'],
      ['about-us','من نحن','About Hetta']
    ].forEach(([id,arabic,english])=>{
      const link=document.createElement('a');
      link.className='nav-section-link';
      link.href=document.body.classList.contains('home-page')?`#${id}`:`index.html#${id}`;
      link.dataset.ar=arabic;
      link.dataset.en=english;
      link.textContent=currentLang==='en'?english:arabic;
      nav.appendChild(link);
    });
  }

  const mark=document.querySelector('.about-mark');
  if(mark&&!mark.querySelector('.about-logo-img')){
    const logo=document.createElement('img');
    logo.className='brand-logo-img about-logo-img';
    logo.src='assets/logo-dark.png';
    logo.dataset.dark='assets/logo-dark.png';
    logo.dataset.light='assets/logo-light.png';
    logo.alt='Hetta Fashion';
    mark.replaceChildren(logo);
  }
}

function setupStickyHeader(){
  const header=document.querySelector('header');
  if(!header)return;
  const update=()=>header.classList.toggle('is-scrolled',window.scrollY>8);
  update();
  window.addEventListener('scroll',update,{passive:true});
}

function restoreHomeSectionHash(){
 const sectionId=decodeURIComponent(location.hash.slice(1));
 if(!['shop-by-category','new-arrivals','services','benefits','about-us'].includes(sectionId))return;
 const section=document.getElementById(sectionId);
 if(section)requestAnimationFrame(()=>requestAnimationFrame(()=>section.scrollIntoView({block:'start'})));
}

document.addEventListener('DOMContentLoaded',()=>{setupPageLoader();setupHomeSectionNavigation();setupTheme();applyStoreDesign();setupShippingMarquee();updateCount();updateWishlistCount();setupHeaderMenus();setupStickyHeader();applyLanguage();setupSearch();setupMobileSearch();setupAdminGuard();restoreHomeSectionHash()});
window.addEventListener('storage',event=>{if(event.key==='hf_settings')updateFreeShippingContent();if(event.key==='hf_coupons')renderStoreCouponOffers();if(event.key==='hf_wish')updateWishlistCount()});
