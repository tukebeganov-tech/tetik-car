import { useCallback, useEffect, useState } from 'react'
import { Search, MapPin, SlidersHorizontal, CarFront, Wrench, Disc3, BatteryCharging, Gauge, ArrowRight, Plus, Home, MessageCircle, UserRound, Bell, ChevronRight, Languages, PackageSearch, LogOut, UserCircle2, RefreshCw } from 'lucide-react'
import { supabase } from './lib/supabase'

type Lang = 'ky' | 'ru'
type Tab = 'home' | 'search' | 'add' | 'offers' | 'profile'
type Profile = { id:string; full_name:string|null; phone:string|null; telegram_id:string|null; language:Lang; role:string }
const words = {
 ky:{city:'Ош шаары',search:'Тетиктин атын же OEM кодун жазыңыз',vehicle:'Унааңызды тандаңыз',categories:'Категориялар',all:'Баарын көрүү',latest:'Жаңы жарыялар',request:'Керектүү тетик табылбай жатабы?',requestBtn:'Суроо-талап жөнөтүү',home:'Башкы',find:'Издөө',add:'Жарыя',offers:'Сунуштар',profile:'Профиль',empty:'Азырынча жарыялар жок',hint:'Дүкөндөр жарыя кошкондо бул жерде көрүнөт.',myProfile:'Менин профилим',signIn:'Telegram аркылуу кирүү',signInHint:'TETIK.CAR Mini App тиркемесин Telegram ичинен ачыңыз.',loading:'Аккаунт текшерилүүдө…',noConfig:'Supabase жөндөөлөрү жок. Cloudflare → Settings → Environment variables бөлүмүнө VITE_SUPABASE_URL жана VITE_SUPABASE_ANON_KEY кошуңуз.',role:'Аккаунт түрү',customer:'Кардар',admin:'Администратор',phone:'Телефон',telegram:'Telegram ID',logout:'Чыгуу',retry:'Кайра текшерүү',telegramOnly:'Mini App тиркемесин Telegram ичинен ачыңыз.',authError:'Кирүү ишке ашкан жок. Кайра аракет кылыңыз.'},
 ru:{city:'Город Ош',search:'Название детали или OEM-код',vehicle:'Выберите автомобиль',categories:'Категории',all:'Смотреть все',latest:'Новые объявления',request:'Не нашли нужную запчасть?',requestBtn:'Отправить запрос',home:'Главная',find:'Поиск',add:'Объявить',offers:'Предложения',profile:'Профиль',empty:'Пока нет объявлений',hint:'Здесь появятся объявления магазинов.',myProfile:'Мой профиль',signIn:'Войти через Telegram',signInHint:'Откройте TETIK.CAR Mini App внутри Telegram.',loading:'Проверяем аккаунт…',noConfig:'Настройки Supabase не добавлены. Добавьте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY в Cloudflare → Settings → Environment variables.',role:'Тип аккаунта',customer:'Покупатель',admin:'Администратор',phone:'Телефон',telegram:'Telegram ID',logout:'Выйти',retry:'Проверить снова',telegramOnly:'Откройте Mini App внутри Telegram.',authError:'Не удалось войти. Попробуйте ещё раз.'}
}
const cats=[{icon:Wrench,ky:'Кыймылдаткыч',ru:'Двигатель'},{icon:Disc3,ky:'Тормоз системасы',ru:'Тормозная система'},{icon:BatteryCharging,ky:'Аккумулятор',ru:'Аккумулятор'},{icon:Gauge,ky:'Кузов жана оптика',ru:'Кузов и оптика'},{icon:CarFront,ky:'Асма бөлүк',ru:'Подвеска'},{icon:PackageSearch,ky:'Башка тетиктер',ru:'Другие запчасти'}]
const makes=['Toyota','Hyundai','Kia','BMW','Mercedes-Benz','BYD']

export default function App(){
 const [lang,setLang]=useState<Lang>('ky'),[tab,setTab]=useState<Tab>('home'),[query,setQuery]=useState('')
 const [profile,setProfile]=useState<Profile|null>(null),[loading,setLoading]=useState(false),[error,setError]=useState('')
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
  if(!supabase)return
  let alive=true
  const init=async()=>{setLoading(true);try{await loadProfile();const {data:{user}}=await supabase.auth.getUser();if(alive&&!user&&tg?.initData)await login()}catch(e){if(alive)setError((e as Error).message)}finally{if(alive)setLoading(false)}}
  void init()
  const {data:listener}=supabase.auth.onAuthStateChange((_event,session)=>{if(!session)setProfile(null);else void loadProfile()})
  return()=>{alive=false;listener.subscription.unsubscribe()}
 },[loadProfile,login])
 const logout=async()=>{if(supabase){await supabase.auth.signOut();setProfile(null)}}
 const nav=[{id:'home' as const,icon:Home,label:t.home},{id:'search' as const,icon:Search,label:t.find},{id:'add' as const,icon:Plus,label:t.add},{id:'offers' as const,icon:MessageCircle,label:t.offers},{id:'profile' as const,icon:UserRound,label:t.profile}]
 return <div className="shell">
  <header className="topbar"><div className="brand"><div className="mark">T</div><div><b>TETIK<span>.CAR</span></b><small>ТАП. САЛЫШТЫР. САТЫП АЛ.</small></div></div><div className="actions"><button className="icon" aria-label="Notifications"><Bell size={19}/></button><button className="lang" onClick={()=>setLang(lang==='ky'?'ru':'ky')}><Languages size={16}/>{lang.toUpperCase()}</button></div></header>
  <main>
   {tab==='home'&&<><button className="location" onClick={()=>setTab('search')}><MapPin size={16}/>{t.city}<ChevronRight size={16}/></button><section className="hero"><div><span className="eyebrow">AUTO PARTS MARKETPLACE</span><h1>{lang==='ky'?'Керектүү тетикти тез тап.':'Найдите нужную запчасть.'}</h1><p>{lang==='ky'?'Дүкөндөрдүн бааларын салыштырып, ылайыктуусун тандаңыз.':'Сравнивайте цены магазинов и выбирайте подходящее.'}</p></div><CarFront className="car" size={82}/></section><section className="searchbox"><div className="searchrow"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/><button className="filter" onClick={()=>setTab('search')}><SlidersHorizontal size={18}/></button></div><button className="primary" onClick={()=>setTab('search')}>{lang==='ky'?'Издөө':'Найти'}<ArrowRight size={18}/></button></section><section className="section"><div className="heading"><div><span className="kicker">GARAGE</span><h2>{t.vehicle}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="makes">{makes.map(m=><button key={m} onClick={()=>{setQuery(m);setTab('search')}}>{m}</button>)}</div></section><section className="section"><div className="heading"><div><span className="kicker">CATALOG</span><h2>{t.categories}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="cats">{cats.map(({icon:Icon,ky,ru})=><button className="cat" key={ky} onClick={()=>{setQuery(lang==='ky'?ky:ru);setTab('search')}}><span><Icon size={21}/></span><b>{lang==='ky'?ky:ru}</b><ChevronRight size={15}/></button>)}</div></section><section className="request"><span className="kicker">SMART REQUEST</span><h2>{t.request}</h2><p>{lang==='ky'?'Бир суроо-талап — бир нече дүкөндөн сунуш.':'Один запрос — предложения от нескольких магазинов.'}</p><button onClick={()=>setTab('add')}>{t.requestBtn}<ArrowRight size={16}/></button></section><section className="section"><div className="heading"><div><span className="kicker">FRESH PARTS</span><h2>{t.latest}</h2></div><button className="link" onClick={()=>setTab('search')}>{t.all}<ChevronRight size={15}/></button></div><div className="empty"><PackageSearch size={30}/><b>{t.empty}</b><small>{t.hint}</small></div></section></>}
   {tab==='profile'&&<section className="profile-page"><div className="profile-title"><span className="kicker">ACCOUNT</span><h1>{t.myProfile}</h1></div>{loading&&<div className="profile-card muted"><RefreshCw className="spin" size={20}/>{t.loading}</div>}{!loading&&profile&&<div className="profile-card"><div className="profile-avatar"><UserCircle2 size={34}/></div><h2>{profile.full_name||'TETIK.CAR'}</h2><div className="profile-line"><span>{t.role}</span><b>{profile.role==='admin'?t.admin:t.customer}</b></div><div className="profile-line"><span>{t.phone}</span><b>{profile.phone||'—'}</b></div><div className="profile-line"><span>{t.telegram}</span><b>{profile.telegram_id||'—'}</b></div><button className="logout" onClick={logout}><LogOut size={17}/>{t.logout}</button></div>}{!loading&&!profile&&<div className="profile-card sign-card"><div className="profile-avatar"><UserCircle2 size={34}/></div><h2>{t.signIn}</h2><p>{t.signInHint}</p><button className="primary" onClick={login}><RefreshCw size={17}/>{t.retry}</button></div>}{error&&<div className="error-box">{error}</div>}</section>}
   {tab!=='home'&&tab!=='profile'&&<section className="placeholder-page"><span className="kicker">TETIK.CAR</span><h1>{nav.find(n=>n.id===tab)?.label}</h1><p>{lang==='ky'?'Бул модулду кийинки этапта Supabase базасына туташтырабыз.':'Этот модуль подключим к Supabase на следующем этапе.'}</p></section>}
  </main>
  <nav className="bottom">{nav.map(({id,icon:Icon,label})=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><span><Icon size={20}/></span><small>{label}</small></button>)}</nav>
 </div>
}
