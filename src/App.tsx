import { useCallback, useEffect, useState } from 'react'
import { Search, MapPin, SlidersHorizontal, CarFront, Wrench, Disc3, BatteryCharging, Gauge, ArrowRight, Plus, Home, MessageCircle, UserRound, Bell, ChevronRight, Languages, PackageSearch, LogOut, UserCircle2, RefreshCw } from 'lucide-react'
import { supabase } from './lib/supabase'

type Lang = 'ky' | 'ru'
type Tab = 'home' | 'search' | 'add' | 'offers' | 'profile'
type Profile = { id:string; full_name:string|null; phone:string|null; telegram_id:string|null; language:Lang; role:string }
type Choice = {id:string;name:string}

const words = {
 ky:{city:'Ош шаары',search:'Тетиктин атын же OEM кодун жазыңыз',vehicle:'Унааңызды тандаңыз',categories:'Категориялар',all:'Баарын көрүү',latest:'Жаңы жарыялар',request:'Керектүү тетик табылбай жатабы?',requestBtn:'Суроо-талап жөнөтүү',home:'Башкы',find:'Издөө',add:'Жарыя',offers:'Сунуштар',profile:'Профиль',empty:'Азырынча жарыялар жок',hint:'Дүкөндөр жарыя кошкондо бул жерде көрүнөт.',myProfile:'Менин профилим',signIn:'Telegram аркылуу кирүү',signInHint:'TETIK.CAR Mini App тиркемесин Telegram ичинен ачыңыз.',loading:'Аккаунт текшерилүүдө…',noConfig:'Supabase жөндөөлөрү жок. Cloudflare → Settings → Environment variables бөлүмүнө VITE_SUPABASE_URL жана VITE_SUPABASE_ANON_KEY кошуңуз.',role:'Аккаунт түрү',customer:'Кардар',admin:'Администратор',phone:'Телефон',telegram:'Telegram ID',logout:'Чыгуу',retry:'Кайра текшерүү',telegramOnly:'Mini App тиркемесин Telegram ичинен ачыңыз.',authError:'Кирүү ишке ашкан жок.',searchTitle:'Тетик издөө',searchHint:'Атын, OEM кодун же унааны көрсөтүңүз.',part:'Тетиктин аты же OEM',example:'Мисалы: Camry фара, 04465-33450',car:'Унаа',allBrands:'Бардык маркалар',allModels:'Бардык моделдер',allYears:'Бардык жылдар',condition:'Абалы',any:'Баары',new:'Жаңы',used:'Колдонулган',price:'Баасы, сом',min:'Мин. баа',max:'Макс. баа',findParts:'Тетиктерди издөө',searching:'Изделүүдө…',found:'Табылганы',noResults:'Азырынча ылайыктуу тетик табылган жок',tryAgain:'Башка аталыш же унаа менен кайра издеп көрүңүз.',delivery:'Жеткирүү бар',noOffers:'Дүкөндөрдүн сунуштары ушул жерде көрсөтүлөт.',addLater:'Жарыя кошуу формасын кийинки этапта жасайбыз.',priceError:'Минималдуу баа максималдуу баадан чоң болбошу керек.'},
 ru:{city:'Город Ош',search:'Название детали или OEM-код',vehicle:'Выберите автомобиль',categories:'Категории',all:'Смотреть все',latest:'Новые объявления',request:'Не нашли нужную запчасть?',requestBtn:'Отправить запрос',home:'Главная',find:'Поиск',add:'Объявить',offers:'Предложения',profile:'Профиль',empty:'Пока нет объявлений',hint:'Здесь появятся объявления магазинов.',myProfile:'Мой профиль',signIn:'Войти через Telegram',signInHint:'Откройте TETIK.CAR Mini App внутри Telegram.',loading:'Проверяем аккаунт…',noConfig:'Добавьте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в Cloudflare → Settings → Environment variables.',role:'Тип аккаунта',customer:'Покупатель',admin:'Администратор',phone:'Телефон',telegram:'Telegram ID',logout:'Выйти',retry:'Проверить снова',telegramOnly:'Откройте Mini App внутри Telegram.',authError:'Не удалось войти.',searchTitle:'Поиск запчастей',searchHint:'Укажите название, OEM-код или автомобиль.',part:'Название детали или OEM',example:'Например: фара Camry, 04465-33450',car:'Автомобиль',allBrands:'Все марки',allModels:'Все модели',allYears:'Любой год',condition:'Состояние',any:'Любое',new:'Новое',used:'Б/у',price:'Цена, сом',min:'Цена от',max:'Цена до',findParts:'Найти запчасти',searching:'Ищем…',found:'Найдено',noResults:'Подходящих запчастей пока нет',tryAgain:'Измените запрос или параметры автомобиля.',delivery:'Есть доставка',noOffers:'Здесь будут отображаться предложения магазинов.',addLater:'Форму публикации сделаем следующим этапом.',priceError:'Минимальная цена не может быть выше максимальной.'}
}
const cats=[{icon:Wrench,ky:'Кыймылдаткыч',ru:'Двигатель'},{icon:Disc3,ky:'Тормоз системасы',ru:'Тормозная система'},{icon:BatteryCharging,ky:'Аккумулятор',ru:'Аккумулятор'},{icon:Gauge,ky:'Кузов жана оптика',ru:'Кузов и оптика'},{icon:CarFront,ky:'Асма бөлүк',ru:'Подвеска'},{icon:PackageSearch,ky:'Башка тетиктер',ru:'Другие запчасти'}]
const makes=['Toyota','Hyundai','Kia','BMW','Mercedes-Benz','BYD']

export default function App(){
 const [lang,setLang]=useState<Lang>('ky'),[tab,setTab]=useState<Tab>('home'),[query,setQuery]=useState('')
 const [profile,setProfile]=useState<Profile|null>(null),[loading,setLoading]=useState(false),[error,setError]=useState('')
 const [brands,setBrands]=useState<Choice[]>([]),[models,setModels]=useState<Choice[]>([])
 const [brandId,setBrandId]=useState(''),[modelId,setModelId]=useState(''),[year,setYear]=useState('')
 const [condition,setCondition]=useState(''),[minPrice,setMinPrice]=useState(''),[maxPrice,setMaxPrice]=useState('')
 const [results,setResults]=useState<any[]>([]),[searching,setSearching]=useState(false),[searchError,setSearchError]=useState(''),[searched,setSearched]=useState(false)
 const t=words[lang]
 const loadProfile=useCallback(async()=>{
  if(!supabase)return
  const {data:{user}}=await supabase.auth.getUser()
  if(!user){setProfile(null);return}
  const {data,error}=await supabase.from('profiles').select('id,full_name,phone,telegram_id,language,role').eq('id',user.id).maybeSingle()
  if(error)throw error
  setProfile(data as Profile|null)
  if(data?.language==='ky'||data?.language==='ru')setLang(data.language)
 },[])
 const login=useCallback(async()=>{
  setError('')
  if(!supabase){setError(t.noConfig);return}
  const initData=(window as any).Telegram?.WebApp?.initData
  if(!initData){setError(t.telegramOnly);return}
  setLoading(true)
  try{
   const {data,error}=await supabase.functions.invoke('telegram-auth',{body:{initData}})
   if(error)throw error
   if(!data?.success||!data?.token_hash)throw new Error(data?.error||t.authError)
   const {error:otpError}=await supabase.auth.verifyOtp({token_hash:data.token_hash,type:data.type||'magiclink'})
   if(otpError)throw otpError
   await loadProfile()
  }catch(e){setError((e as Error).message||t.authError)}finally{setLoading(false)}
 },[loadProfile,t.noConfig,t.telegramOnly,t.authError])
 useEffect(()=>{
  const tg=(window as any).Telegram?.WebApp;tg?.ready?.();tg?.expand?.()
  const client=supabase
  if(!client)return
  let alive=true
  const init=async()=>{setLoading(true);try{await loadProfile();const {data:{user}}=await client.auth.getUser();if(alive&&!user&&tg?.initData)await login()}catch(e){if(alive)setError((e as Error).message)}finally{if(alive)setLoading(false)}}
  void init()
  const {data:listener}=client.auth.onAuthStateChange((_event,session)=>{if(!session)setProfile(null);else void loadProfile()})
  return()=>{alive=false;listener.subscription.unsubscribe()}
 },[loadProfile,login])
 useEffect(()=>{if(!supabase)return;void supabase.from('vehicle_brands').select('id,name').order('name').then(({data})=>{if(data)setBrands(data as Choice[])})},[])
 useEffect(()=>{if(!supabase||!brandId){setModels([]);setModelId('');return}void supabase.from('vehicle_models').select('id,name').eq('brand_id',brandId).order('name').then(({data})=>{if(data)setModels(data as Choice[])})},[brandId])
 const runSearch=async()=>{
  if(!supabase){setSearchError(t.noConfig);return}
  if(minPrice&&maxPrice&&Number(minPrice)>Number(maxPrice)){setSearchError(t.priceError);return}
  setSearching(true);setSearchError('');setSearched(true)
  try{
   const {data,error}=await supabase.rpc('search_products',{p_brand_id:brandId||null,p_model_id:modelId||null,p_vehicle_year:year?Number(year):null,p_category_id:null,p_query:query.trim()||null,p_condition:condition||null,p_min_price:minPrice?Number(minPrice):null,p_max_price:maxPrice?Number(maxPrice):null,p_settlement_id:null,p_limit:50,p_offset:0})
   if(error)throw error
   setResults(data||[])
  }catch(e){setSearchError((e as Error).message);setResults([])}finally{setSearching(false)}
 }
 const logout=async()=>{if(supabase){await supabase.auth.signOut();setProfile(null)}}
 const nav=[{id:'home' as const,icon:Home,label:t.home},{id:'search' as const,icon:Search,label:t.find},{id:'add' as const,icon:Plus,label:t.add},{id:'offers' as const,icon:MessageCircle,label:t.offers},{id:'profile' as const,icon:UserRound,label:t.profile}]
 return <div className="shell">
  <header className="topbar"><div className="brand"><div className="mark">T</div><div><b>TETIK<span>.CAR</span></b><small>ТАП. САЛЫШТЫР. САТЫП АЛ.</small></div></div><div className="actions"><button className="icon" aria-label="Notifications"><Bell size={19}/></button><button className="lang" onClick={()=>setLang(lang==='ky'?'ru':'ky')}><Languages size={16}/>{lang.toUpperCase()}</button></div></header>
  <main>
   {tab==='home'&&<><button className="location" onClick={()=>setTab('search')}><MapPin size={16}/>{t.city}<ChevronRight size={16}/></button><section className="hero"><div><span className="eyebrow">AUTO PARTS MARKETPLACE</span><h1>{lang==='ky'?'Керектүү тетикти тез тап.':'Найдите нужную запчасть.'}</h1><p>{lang==='ky'?'Дүкөндөрдүн бааларын салыштырып, ылайыктуусун тандаңыз.':'Сравнивайте цены магазинов и выбирайте подходящее.'}</p></div><CarFront className="car" size={82}/></section><section className="searchbox"><div className="searchrow"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/><button className="filter" onClick={()=>setTab('search')}><SlidersHorizontal size={18}/></button></div><button className="primary" onClick={()=>{setTab('search');void runSearch()}}>{lang==='ky'?'Издөө':'Найти'}<ArrowRight size={18}/></button></section><section className="section"><div className="heading"><div><span className="kicker">GARAGE</span><h2>{t.vehicle}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="makes">{makes.map(m=><button key={m} onClick={()=>{setQuery(m);setTab('search')}}>{m}</button>)}</div></section><section className="section"><div className="heading"><div><span className="kicker">CATALOG</span><h2>{t.categories}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="cats">{cats.map(({icon:Icon,ky,ru})=><button className="cat" key={ky} onClick={()=>{setQuery(lang==='ky'?ky:ru);setTab('search')}}><span><Icon size={21}/></span><b>{lang==='ky'?ky:ru}</b><ChevronRight size={15}/></button>)}</div></section><section className="request"><span className="kicker">SMART REQUEST</span><h2>{t.request}</h2><p>{lang==='ky'?'Бир суроо-талап — бир нече дүкөндөн сунуш.':'Один запрос — предложения от нескольких магазинов.'}</p><button onClick={()=>setTab('add')}>{t.requestBtn}<ArrowRight size={16}/></button></section><section className="section"><div className="heading"><div><span className="kicker">FRESH PARTS</span><h2>{t.latest}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="empty"><PackageSearch size={30}/><b>{t.empty}</b><small>{t.hint}</small></div></section></>}
   {tab==='search'&&<section className="search-page"><div className="profile-title"><span className="kicker">PARTS CATALOG</span><h1>{t.searchTitle}</h1><p className="page-subtitle">{t.searchHint}</p></div><div className="search-panel">
    <label className="field-label">{t.part}</label><input className="full-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.example}/>
    <div className="panel-divider"/><label className="field-label">{t.car}</label><div className="form-grid">
     <select value={brandId} onChange={e=>{setBrandId(e.target.value);setModelId('')}}><option value="">{t.allBrands}</option>{brands.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
     <select value={modelId} onChange={e=>setModelId(e.target.value)} disabled={!brandId}><option value="">{t.allModels}</option>{models.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
     <select value={year} onChange={e=>setYear(e.target.value)}><option value="">{t.allYears}</option>{Array.from({length:36},(_,i)=>String(2026-i)).map(y=><option key={y} value={y}>{y}</option>)}</select>
    </div><div className="panel-divider"/><label className="field-label">{t.condition}</label><div className="choice-row"><button type="button" className={!condition?'chosen':''} onClick={()=>setCondition('')}>{t.any}</button><button type="button" className={condition==='new'?'chosen':''} onClick={()=>setCondition('new')}>{t.new}</button><button type="button" className={condition==='used'?'chosen':''} onClick={()=>setCondition('used')}>{t.used}</button></div>
    <label className="field-label price-label">{t.price}</label><div className="form-grid two"><input className="full-input" inputMode="numeric" value={minPrice} onChange={e=>setMinPrice(e.target.value.replace(/[^0-9]/g,''))} placeholder={t.min}/><input className="full-input" inputMode="numeric" value={maxPrice} onChange={e=>setMaxPrice(e.target.value.replace(/[^0-9]/g,''))} placeholder={t.max}/></div>
    <button className="primary search-submit" onClick={()=>void runSearch()} disabled={searching}>{searching?t.searching:t.findParts}<ArrowRight size={18}/></button></div>
    {searchError&&<div className="error-box">{searchError}</div>}{searched&&!searching&&!searchError&&<div className="results-head">{t.found}: {results.length}</div>}
    {results.map((p:any)=><article className="product-result" key={p.product_id}><div className="result-top"><span>{p.product_condition==='new'?t.new:t.used}</span><b>{Number(p.product_price).toLocaleString()} {p.product_currency||'KGS'}</b></div><h3>{p.product_title}</h3>{p.product_oem&&<small>OEM: {p.product_oem}</small>}<p>{p.business_name} · {p.business_address||t.city}</p>{p.delivery_available&&<small className="delivery-label">{t.delivery}</small>}</article>)}
    {searched&&!searching&&!searchError&&results.length===0&&<div className="empty"><PackageSearch size={28}/><b>{t.noResults}</b><small>{t.tryAgain}</small></div>}
   </section>}
   {tab==='profile'&&<section className="profile-page"><div className="profile-title"><span className="kicker">ACCOUNT</span><h1>{t.myProfile}</h1></div>{loading&&<div className="profile-card muted"><RefreshCw className="spin" size={20}/>{t.loading}</div>}{!loading&&profile&&<div className="profile-card"><div className="profile-avatar"><UserCircle2 size={34}/></div><h2>{profile.full_name||'TETIK.CAR'}</h2><div className="profile-line"><span>{t.role}</span><b>{profile.role==='admin'?t.admin:t.customer}</b></div><div className="profile-line"><span>{t.phone}</span><b>{profile.phone||'—'}</b></div><div className="profile-line"><span>{t.telegram}</span><b>{profile.telegram_id||'—'}</b></div><button className="logout" onClick={logout}><LogOut size={17}/>{t.logout}</button></div>}{!loading&&!profile&&<div className="profile-card sign-card"><div className="profile-avatar"><UserCircle2 size={34}/></div><h2>{t.signIn}</h2><p>{t.signInHint}</p><button className="primary" onClick={login}><RefreshCw size={17}/>{t.retry}</button></div>}{error&&<div className="error-box">{error}</div>}</section>}
   {tab==='offers'&&<section className="placeholder-page"><span className="kicker">TETIK.CAR</span><h1>{t.offers}</h1><p>{t.noOffers}</p></section>}
   {tab==='add'&&<section className="placeholder-page"><span className="kicker">TETIK.CAR</span><h1>{t.add}</h1><p>{t.addLater}</p></section>}
  </main>
  <nav className="bottom">{nav.map(({id,icon:Icon,label})=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span><Icon size={20}/></span><small>{label}</small></button>)}</nav>
 </div>
}
