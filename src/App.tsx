import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Bell, CarFront, Check, ChevronRight, CircleUserRound,
  Home, ImagePlus, Languages, LogOut, MapPin, MessageCircle, Package, Plus, Search,
  Store, UserRound, X, Wrench, ShieldCheck, RefreshCw, Phone
} from 'lucide-react'
import { supabase } from './lib/supabase'

type Lang = 'ky' | 'ru'
type Tab = 'home' | 'search' | 'add' | 'offers' | 'profile' | 'shop' | 'admin'
type Profile = {
  id: string
  full_name: string | null
  phone: string | null
  telegram_id: string | null
  language: Lang | null
  role: string | null
}
type Business = {
  id: string
  name: string
  description: string | null
  phone: string | null
  address: string | null
  status: string
}
type AdminBusiness = Business & { created_at?: string | null; created_by?: string | null }
type PartRequest = {
  id: string; customer_id: string; part_name: string; description: string | null
  budget: number | null; status: string; created_at: string
}
type PartOffer = {
  id: string; request_id: string; business_id: string; product_id: string | null
  price: number; condition: string; description: string | null
  delivery_available: boolean; warranty_days: number; status: string; created_at: string
  business?: { name?: string | null; phone?: string | null; address?: string | null } | null
}
type Product = {
  id: string
  title: string
  description: string | null
  condition: string
  price: number
  currency: string
  quantity: number
  oem_number: string | null
  status: string
  business_id: string
  business_name?: string
  photo_url?: string | null
}

type OrderRow = {
  id: string
  customer_id: string
  business_id: string
  product_id: string | null
  offer_id: string | null
  quantity: number
  unit_price: number
  delivery_method: 'pickup' | 'delivery'
  delivery_address: string | null
  customer_phone: string | null
  status: string
  created_at: string
  product?: { title?: string | null } | null
  business?: { name?: string | null } | null
}

type CatalogRow = { id: string; name?: string | null; name_ky?: string | null; name_ru?: string | null; parent_id?: string | null; brand_id?: string | null; is_active?: boolean | null }
type RegionRow = { id: string; code: string; name_ky: string | null; name_ru: string | null; region_type: 'city' | 'region' | string; is_active: boolean | null }
type DistrictRow = { id: string; region_id: string; name_ky: string | null; name_ru: string | null; is_active: boolean | null }
type CommunityRow = { id: string; district_id: string; name_ky: string | null; name_ru: string | null; is_active: boolean | null }
type SettlementRow = { id: string; community_id: string; name_ky: string | null; name_ru: string | null; settlement_type: string | null; is_active: boolean | null }

function catalogLabel(row: CatalogRow, lang: Lang) {
  return (lang === 'ky' ? row.name_ky : row.name_ru) || row.name || row.name_ky || row.name_ru || ''
}

const text = {
  ky: {
    home: 'Башкы', search: 'Издөө', add: 'Жарыя', offers: 'Сунуштар', profile: 'Профиль',
    city: 'Ош шаары', heroTitle: 'Керектүү тетикти тез тап.', heroSub: 'Дүкөндөрдүн бааларын салыштырып, ылайыктуусун тандаңыз.',
    searchPlaceholder: 'Тетиктин атын же OEM кодун жазыңыз', searchNow: 'Издөө',
    categories: 'Категориялар', requestTitle: 'Керектүү тетик табылбай жатабы?', requestSub: 'Суроо-талап жөнөтүп, дүкөндөрдөн сунуш алыңыз.',
    request: 'Суроо-талап жөнөтүү', latest: 'Жаңы жарыялар', noProducts: 'Азырынча тетик жарыяланган жок.',
    searchTitle: 'Тетик издөө', brand: 'Марка', model: 'Модель', all: 'Баары', condition: 'Абалы',
    any: 'Баары', new: 'Жаңы', used: 'Колдонулган', minPrice: 'Баасы мин.', maxPrice: 'Баасы макс.',
    find: 'Тетиктерди издөө', results: 'Табылган тетиктер', noResults: 'Тетик табылган жок.',
    addTitle: 'Жаңы жарыя', shopFirst: 'Адегенде дүкөн ачыңыз. Дүкөн текшерилгенден кийин тетик жарыялай аласыз.',
    openShop: 'Дүкөн ачуу', productTitle: 'Тетиктин аталышы', productDesc: 'Сүрөттөмө', oem: 'OEM номери',
    productPrice: 'Баасы (сом)', quantity: 'Саны', saveProduct: 'Жарыялоо',
    uploadPhotos: 'Тетиктин сүрөттөрү', photoHint: '5 сүрөткө чейин, ар бири 5 МБдан ашпасын', removePhoto: 'Өчүрүү', shopName: 'Дүкөндүн аталышы',
    phone: 'Телефон', address: 'Дарек', description: 'Кыскача маалымат', createShop: 'Дүкөн ачууга өтүнмө',
    shop: 'Менин дүкөнүм', pending: 'Текшерилүүдө', approved: 'Ырасталды', rejected: 'Четке кагылды',
    noShop: 'Сизде дүкөн жок', shopStatus: 'Дүкөндүн абалы', myProducts: 'Менин жарыяларым',
    profileTitle: 'Менин профилим', signIn: 'Telegram аркылуу кирүү', signInHint: 'TETIK.CAR тиркемесин Telegram ичинен ачыңыз.',
    logout: 'Чыгуу', loading: 'Жүктөлүүдө…', loginRequired: 'Улантуу үчүн Telegram аркылуу кириңиз.',
    telegramOnly: 'Mini App тиркемесин Telegram ичинен ачыңыз.', noConfig: 'Supabase жөндөөлөрү табылган жок.',
    error: 'Ката кетти', successShop: 'Дүкөн ачууга өтүнмө жөнөтүлдү.', successProduct: 'Тетик жарыяланды.',
    required: 'Милдеттүү талааларды толтуруңуз.', noOffers: 'Сизге келген сунуштар ушул жерде көрүнөт.',
    customer: 'Кардар', seller: 'Сатуучу', switchSeller: 'Сатуучу режими', switchCustomer: 'Кардар режими',
    requestPart: 'Керектүү тетик', requestDesc: 'Кошумча маалымат', budget: 'Бюджет (сом)',
    sendRequest: 'Суроо-талап жөнөтүү', requestSent: 'Суроо-талап жөнөтүлдү.', myRequests: 'Менин суроо-талаптарым',
    delivery: 'Жеткирүү бар', logoutConfirm: 'Аккаунттан чыгасызбы?', roleAdmin: 'Администратор',
    noBusinessYet: 'Дүкөн маалыматтары табылган жок.', open: 'Ачуу', back: 'Артка', admin: 'Админ', adminTitle: 'Администратор панели', pendingShops: 'Текшерүүнү күтүп жаткан дүкөндөр', approve: 'Жактыруу', reject: 'Четке кагуу', noPending: 'Жаңы өтүнмөлөр жок.', allShops: 'Баары', approvedShops: 'Жактырылган', rejectedShops: 'Четке кагылган', searchShops: 'Дүкөн же телефон издөө', approvedNotice: 'Дүкөн жактырылды.', rejectedNotice: 'Дүкөн четке кагылды.', openRequests: 'Ачык суроо-талаптар', sendOffer: 'Сунуш жөнөтүү', offerPrice: 'Сунуш баасы (сом)', offerCondition: 'Тетиктин абалы', offerDescription: 'Сунуш жөнүндө маалымат', offerDelivery: 'Жеткирүү бар', offerWarranty: 'Кепилдик (күн)', offerSent: 'Сунуш ийгиликтүү жөнөтүлдү.', noRequests: 'Азырынча суроо-талап жок.', noMyRequests: 'Сизде азырынча суроо-талап жок.', waitingOffers: 'Сатуучулардын сунушу күтүлүүдө.', offersCount: 'Сунуштар', requestBudget: 'Бюджет', contactSeller: 'Сатуучуга чалуу', refresh: 'Жаңыртуу', notificationTitle: 'Билдирүүлөр', noNotifications: 'Азырынча билдирүү жок.', unread: 'Жаңы', markRead: 'Окулду', adminSubtitle: 'Дүкөндөрдү башкаруу жана өтүнмөлөрдү текшерүү', allShopsCount: 'Бардык дүкөндөр', newApplications: 'жаңы өтүнмө', close: 'Жабуу', offerNoPhone: 'Телефон көрсөтүлгөн эмес.', details: 'Толук маалымат', partDetails: 'Тетик жөнүндө маалымат', stock: 'Калдык', warranty: 'Кепилдик', sellerInfo: 'Сатуучу', callSeller: 'Сатуучуга чалуу', closeDetails: 'Жабуу', noDescription: 'Сүрөттөмө берилген эмес.', myOrders: 'Менин заказдарым', orderStatus: 'Статус', orderCancel: 'Заказды жокко чыгаруу', orderConfirm: 'Заказды ырастоо', orderReady: 'Даяр', orderDelivering: 'Жеткирүүдө', orderComplete: 'Аяктады', orderCancelled: 'Жокко чыгарылды', orderPending: 'Күтүүдө', orderConfirmed: 'Ырасталды', orderPickup: 'Өзүм алып кетем', orderDelivery: 'Жеткирүү', noOrders: 'Азырынча заказ жок.', orderUpdated: 'Заказдын статусу жаңыртылды.', orderNow: 'Заказ берүү', orderQty: 'Заказдын саны', pickup: 'Өзүм алып кетем', deliveryOrder: 'Жеткирип берүү', deliveryAddress: 'Жеткирүү дареги', orderSuccess: 'Заказ ийгиликтүү түзүлдү. Сатуучу сиз менен байланышат.', orderFailed: 'Заказ түзүлгөн жок.', reviewTitle: 'Заказга баа берүү', reviewRating: 'Баалоо', reviewComment: 'Пикириңиз (милдеттүү эмес)', reviewSubmit: 'Пикир жөнөтүү', reviewSent: 'Пикириңиз сакталды. Рахмат!', reviewAlready: 'Бул заказга мурда баа берилген.', reviewNeedComplete: 'Заказ аяктагандан кийин гана баа бере аласыз.', ratingLabel: 'Рейтинг', reviewsCount: 'пикир', noReviews: 'Азырынча баа жок.'
  },
  ru: {
    home: 'Главная', search: 'Поиск', add: 'Объявить', offers: 'Предложения', profile: 'Профиль',
    city: 'Город Ош', heroTitle: 'Найдите нужную запчасть.', heroSub: 'Сравнивайте цены магазинов и выбирайте подходящее.',
    searchPlaceholder: 'Название детали или OEM-код', searchNow: 'Найти',
    categories: 'Категории', requestTitle: 'Не нашли нужную запчасть?', requestSub: 'Отправьте запрос и получите предложения магазинов.',
    request: 'Создать запрос', latest: 'Новые объявления', noProducts: 'Пока нет опубликованных запчастей.',
    searchTitle: 'Поиск запчастей', brand: 'Марка', model: 'Модель', all: 'Все', condition: 'Состояние',
    any: 'Любое', new: 'Новое', used: 'Б/у', minPrice: 'Цена от', maxPrice: 'Цена до',
    find: 'Найти запчасти', results: 'Найденные запчасти', noResults: 'Запчасти не найдены.',
    addTitle: 'Новое объявление', shopFirst: 'Сначала откройте магазин. После проверки магазина вы сможете публиковать запчасти.',
    openShop: 'Открыть магазин', productTitle: 'Название детали', productDesc: 'Описание', oem: 'OEM-номер',
    productPrice: 'Цена (сом)', quantity: 'Количество', saveProduct: 'Опубликовать',
    uploadPhotos: 'Фотографии запчасти', photoHint: 'До 5 фото, каждое не более 5 МБ', removePhoto: 'Убрать', shopName: 'Название магазина',
    phone: 'Телефон', address: 'Адрес', description: 'Краткое описание', createShop: 'Отправить заявку на магазин',
    shop: 'Мой магазин', pending: 'На проверке', approved: 'Подтверждён', rejected: 'Отклонён',
    noShop: 'У вас пока нет магазина', shopStatus: 'Статус магазина', myProducts: 'Мои объявления',
    profileTitle: 'Мой профиль', signIn: 'Войти через Telegram', signInHint: 'Откройте TETIK.CAR внутри Telegram.',
    logout: 'Выйти', loading: 'Загрузка…', loginRequired: 'Войдите через Telegram, чтобы продолжить.',
    telegramOnly: 'Откройте Mini App внутри Telegram.', noConfig: 'Настройки Supabase не найдены.',
    error: 'Ошибка', successShop: 'Заявка на магазин отправлена.', successProduct: 'Запчасть опубликована.',
    required: 'Заполните обязательные поля.', noOffers: 'Входящие предложения появятся здесь.',
    customer: 'Покупатель', seller: 'Продавец', switchSeller: 'Режим продавца', switchCustomer: 'Режим покупателя',
    requestPart: 'Какая запчасть нужна?', requestDesc: 'Дополнительная информация', budget: 'Бюджет (сом)',
    sendRequest: 'Отправить запрос', requestSent: 'Запрос отправлен.', myRequests: 'Мои запросы',
    delivery: 'Есть доставка', logoutConfirm: 'Выйти из аккаунта?', roleAdmin: 'Администратор',
    noBusinessYet: 'Данные магазина не найдены.', open: 'Открыть', back: 'Назад', admin: 'Админ', adminTitle: 'Панель администратора', pendingShops: 'Магазины на проверке', approve: 'Одобрить', reject: 'Отклонить', noPending: 'Новых заявок нет.', allShops: 'Все', approvedShops: 'Одобренные', rejectedShops: 'Отклонённые', searchShops: 'Поиск магазина или телефона', approvedNotice: 'Магазин одобрен.', rejectedNotice: 'Магазин отклонён.', openRequests: 'Открытые запросы', sendOffer: 'Отправить предложение', offerPrice: 'Цена предложения (сом)', offerCondition: 'Состояние детали', offerDescription: 'Комментарий к предложению', offerDelivery: 'Есть доставка', offerWarranty: 'Гарантия (дней)', offerSent: 'Предложение успешно отправлено.', noRequests: 'Пока нет запросов.', noMyRequests: 'У вас пока нет запросов.', waitingOffers: 'Ожидаем предложения продавцов.', offersCount: 'Предложений', requestBudget: 'Бюджет', contactSeller: 'Позвонить продавцу', refresh: 'Обновить', notificationTitle: 'Уведомления', noNotifications: 'Пока нет уведомлений.', unread: 'Новое', markRead: 'Прочитано', adminSubtitle: 'Управление магазинами и проверка заявок', allShopsCount: 'Всего магазинов', newApplications: 'новых заявок', close: 'Закрыть', offerNoPhone: 'Телефон не указан.', details: 'Подробнее', partDetails: 'Информация о запчасти', stock: 'В наличии', warranty: 'Гарантия', sellerInfo: 'Продавец', callSeller: 'Позвонить продавцу', closeDetails: 'Закрыть', noDescription: 'Описание не указано.', myOrders: 'Мои заказы', orderStatus: 'Статус', orderCancel: 'Отменить заказ', orderConfirm: 'Подтвердить заказ', orderReady: 'Готов', orderDelivering: 'В доставке', orderComplete: 'Завершить', orderCancelled: 'Отменён', orderPending: 'Ожидает', orderConfirmed: 'Подтверждён', orderPickup: 'Самовывоз', orderDelivery: 'Доставка', noOrders: 'Заказов пока нет.', orderUpdated: 'Статус заказа обновлён.', orderNow: 'Оформить заказ', orderQty: 'Количество', pickup: 'Самовывоз', deliveryOrder: 'Доставка', deliveryAddress: 'Адрес доставки', orderSuccess: 'Заказ успешно создан. Продавец свяжется с вами.', orderFailed: 'Не удалось создать заказ.', reviewTitle: 'Оценить заказ', reviewRating: 'Оценка', reviewComment: 'Ваш отзыв (необязательно)', reviewSubmit: 'Отправить отзыв', reviewSent: 'Ваш отзыв сохранён. Спасибо!', reviewAlready: 'Вы уже оценили этот заказ.', reviewNeedComplete: 'Оценить можно только завершённый заказ.', ratingLabel: 'Рейтинг', reviewsCount: 'отзывов', noReviews: 'Пока нет оценок.'
  }
}


function telegramApp() {
  return (window as any).Telegram?.WebApp
}

async function attachProductPhotos(rows: any[]) {
  if (!supabase || !rows.length) return rows
  const ids = [...new Set(rows.map(row => row.product_id || row.id).filter(Boolean))]
  if (!ids.length) return rows
  const { data, error } = await supabase
    .from('product_images')
    .select('product_id,image_url,sort_order')
    .in('product_id', ids)
    .order('sort_order', { ascending: true })
  if (error) {
    console.warn('Product photos load failed:', error)
    return rows
  }
  const firstPhotoByProduct = new Map<string, string>()
  for (const photo of data || []) {
    if (photo.product_id && photo.image_url && !firstPhotoByProduct.has(photo.product_id)) {
      firstPhotoByProduct.set(photo.product_id, photo.image_url)
    }
  }
  return rows.map(row => ({
    ...row,
    photo_url: firstPhotoByProduct.get(row.product_id || row.id) || null
  }))
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => { const saved = localStorage.getItem('tetik-lang'); return saved === 'ru' ? 'ru' : 'ky' })
  const [tab, setTab] = useState<Tab>('home')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [business, setBusiness] = useState<Business | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [latestProducts, setLatestProducts] = useState<Product[]>([])
  const [editingProductId, setEditingProductId] = useState<string | null>(null)
  const [adminBusinesses, setAdminBusinesses] = useState<AdminBusiness[]>([])
  const [adminFilter, setAdminFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [adminSearch, setAdminSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [mode, setMode] = useState<'customer' | 'seller'>('customer')
  const [myRequests, setMyRequests] = useState<PartRequest[]>([])
  const [openRequests, setOpenRequests] = useState<PartRequest[]>([])
  const [myOffers, setMyOffers] = useState<PartOffer[]>([])
  const [offerDrafts, setOfferDrafts] = useState<Record<string, { price: string; condition: string; description: string; delivery: boolean; warranty: string }>>({})
  const [myOrders, setMyOrders] = useState<OrderRow[]>([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [reviewDrafts, setReviewDrafts] = useState<Record<string, { rating: number; comment: string }>>({})
  const [reviewedOrderIds, setReviewedOrderIds] = useState<string[]>([])
  const [businessRatings, setBusinessRatings] = useState<Record<string, { average: number; count: number }>>({})
  const [notifications, setNotifications] = useState<any[]>([])
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0)
  const [showNotifications, setShowNotifications] = useState(false)

  const [query, setQuery] = useState('')
  const [condition, setCondition] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [searched, setSearched] = useState(false)
  const [vehicleBrands, setVehicleBrands] = useState<CatalogRow[]>([])
  const [vehicleModels, setVehicleModels] = useState<CatalogRow[]>([])
  const [partCategories, setPartCategories] = useState<CatalogRow[]>([])
  const [regions, setRegions] = useState<RegionRow[]>([])
  const [searchRegionId, setSearchRegionId] = useState('f819e3a9-a79b-4a92-a5ca-5354e4543c13')
  const [districts, setDistricts] = useState<DistrictRow[]>([])
  const [communities, setCommunities] = useState<CommunityRow[]>([])
  const [settlements, setSettlements] = useState<SettlementRow[]>([])
  const [searchDistrictId, setSearchDistrictId] = useState('')
  const [searchCommunityId, setSearchCommunityId] = useState('')
  const [searchSettlementId, setSearchSettlementId] = useState('')
  const [searchBrandId, setSearchBrandId] = useState('')
  const [searchModelId, setSearchModelId] = useState('')
  const [searchYear, setSearchYear] = useState('')
  const [searchCategoryId, setSearchCategoryId] = useState('')
  const [searchSubcategoryId, setSearchSubcategoryId] = useState('')
  const [productCategoryId, setProductCategoryId] = useState('')
  const [productSubcategoryId, setProductSubcategoryId] = useState('')
  const [productBrandId, setProductBrandId] = useState('')
  const [productModelId, setProductModelId] = useState('')
  const [productYearFrom, setProductYearFrom] = useState('')
  const [productYearTo, setProductYearTo] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [orderQuantity, setOrderQuantity] = useState('1')
  const [orderDelivery, setOrderDelivery] = useState<'pickup' | 'delivery'>('pickup')
  const [orderAddress, setOrderAddress] = useState('')
  const [orderBusy, setOrderBusy] = useState(false)

  const [shopName, setShopName] = useState('')
  const [shopPhone, setShopPhone] = useState('')
  const [shopAddress, setShopAddress] = useState('')
  const [shopDescription, setShopDescription] = useState('')

  const [productTitle, setProductTitle] = useState('')
  const [productDescription, setProductDescription] = useState('')
  const [productOem, setProductOem] = useState('')
  const [productPrice, setProductPrice] = useState('')
  const [productQuantity, setProductQuantity] = useState('1')
  const [productCondition, setProductCondition] = useState('used')
  const [productImages, setProductImages] = useState<File[]>([])
  const [productImagePreviews, setProductImagePreviews] = useState<string[]>([])

  const [requestTitle, setRequestTitle] = useState('')
  const [requestDescription, setRequestDescription] = useState('')
  const [requestBudget, setRequestBudget] = useState('')

  const t = text[lang]
  useEffect(() => { localStorage.setItem('tetik-lang', lang); document.documentElement.lang = lang }, [lang])
  useEffect(() => {
    const urls = productImages.map(file => URL.createObjectURL(file))
    setProductImagePreviews(urls)
    return () => urls.forEach(url => URL.revokeObjectURL(url))
  }, [productImages])

  const loadCatalog = useCallback(async () => {
    if (!supabase) return
    const [brandsResult, modelsResult, categoriesResult, regionsResult] = await Promise.all([
      supabase.from('vehicle_brands').select('*').eq('is_active', true),
      supabase.from('vehicle_models').select('*'),
      supabase.from('part_categories').select('*').eq('is_active', true),
      supabase.from('admin_regions').select('id,code,name_ky,name_ru,region_type,is_active').eq('is_active', true)
    ])
    if (brandsResult.error) throw brandsResult.error
    if (modelsResult.error) throw modelsResult.error
    if (categoriesResult.error) throw categoriesResult.error
    if (regionsResult.error) console.warn('Regions load failed; using default Osh City:', regionsResult.error)
    const sortRows = (rows: any[]) => [...rows].sort((a, b) => String(a.name_ru || a.name_ky || a.name || '').localeCompare(String(b.name_ru || b.name_ky || b.name || ''), 'ru'))
    setVehicleBrands(sortRows((brandsResult.data || []) as CatalogRow[]))
    setVehicleModels(sortRows((modelsResult.data || []) as CatalogRow[]))
    setPartCategories(sortRows((categoriesResult.data || []) as CatalogRow[]))
    setRegions(((regionsResult.data || []) as RegionRow[]).sort((a, b) => String(a.name_ru || a.name_ky || '').localeCompare(String(b.name_ru || b.name_ky || ''), 'ru')))
  }, [])

  useEffect(() => { void loadCatalog().catch(e => { console.error('Catalog load failed:', e); setError((e as Error).message || t.error) }) }, [loadCatalog])

  // Load the geographic hierarchy from Supabase; never hard-code district or village names.
  useEffect(() => {
    let cancelled = false
    setDistricts([]); setCommunities([]); setSettlements([])
    setSearchDistrictId(''); setSearchCommunityId(''); setSearchSettlementId('')
    if (!supabase || !searchRegionId) return
    void supabase.from('districts').select('id,region_id,name_ky,name_ru,is_active')
      .eq('region_id', searchRegionId).eq('is_active', true)
      .order(lang === 'ky' ? 'name_ky' : 'name_ru')
      .then(({ data, error: queryError }) => {
        if (cancelled) return
        if (queryError) { console.error('Districts load failed:', queryError); return }
        setDistricts((data || []) as DistrictRow[])
      })
    return () => { cancelled = true }
  }, [searchRegionId, lang])

  useEffect(() => {
    let cancelled = false
    setCommunities([]); setSettlements([])
    setSearchCommunityId(''); setSearchSettlementId('')
    if (!supabase || !searchDistrictId) return
    void supabase.from('rural_communities').select('id,district_id,name_ky,name_ru,is_active')
      .eq('district_id', searchDistrictId).eq('is_active', true)
      .order(lang === 'ky' ? 'name_ky' : 'name_ru')
      .then(({ data, error: queryError }) => {
        if (cancelled) return
        if (queryError) { console.error('Communities load failed:', queryError); return }
        setCommunities((data || []) as CommunityRow[])
      })
    return () => { cancelled = true }
  }, [searchDistrictId, lang])

  useEffect(() => {
    let cancelled = false
    setSettlements([]); setSearchSettlementId('')
    if (!supabase || !searchCommunityId) return
    void supabase.from('settlements').select('id,community_id,name_ky,name_ru,settlement_type,is_active')
      .eq('community_id', searchCommunityId).eq('is_active', true)
      .order(lang === 'ky' ? 'name_ky' : 'name_ru')
      .then(({ data, error: queryError }) => {
        if (cancelled) return
        if (queryError) { console.error('Settlements load failed:', queryError); return }
        setSettlements((data || []) as SettlementRow[])
      })
    return () => { cancelled = true }
  }, [searchCommunityId, lang])


  const mainCategories = useMemo(() => partCategories.filter(c => !c.parent_id), [partCategories])
  const searchSubcategories = useMemo(() => partCategories.filter(c => c.parent_id === searchCategoryId), [partCategories, searchCategoryId])
  const productSubcategories = useMemo(() => partCategories.filter(c => c.parent_id === productCategoryId), [partCategories, productCategoryId])
  const searchModels = useMemo(() => vehicleModels.filter(m => !searchBrandId || m.brand_id === searchBrandId), [vehicleModels, searchBrandId])
  const productModels = useMemo(() => vehicleModels.filter(m => !productBrandId || m.brand_id === productBrandId), [vehicleModels, productBrandId])

  const loadBusinessRatings = useCallback(async (businessIds: string[]) => {
    if (!supabase) return
    const ids = [...new Set(businessIds.filter(Boolean))]
    if (!ids.length) return
    try {
      const { data, error: ratingError } = await supabase.rpc('get_business_rating_summary', { p_business_ids: ids })
      if (ratingError) throw ratingError
      const next: Record<string, { average: number; count: number }> = {}
      for (const row of data || []) {
        next[row.business_id] = { average: Number(row.average_rating || 0), count: Number(row.review_count || 0) }
      }
      setBusinessRatings(prev => ({ ...prev, ...next }))
    } catch (e) {
      console.error('Business ratings load failed:', e)
    }
  }, [])

  useEffect(() => { if (business?.id) void loadBusinessRatings([business.id]) }, [business?.id, loadBusinessRatings])

  const ratingText = (businessId?: string | null) => {
    const rating = businessId ? businessRatings[businessId] : undefined
    if (!rating || rating.count === 0) return t.noReviews
    return `★ ${rating.average.toFixed(1)} · ${rating.count} ${t.reviewsCount}`
  }

  const loadLatestProducts = useCallback(async () => {
    if (!supabase) return
    try {
      const { data, error: rpcError } = await supabase.rpc('search_products', {
        p_brand_id: null, p_model_id: null, p_vehicle_year: null,
        p_category_id: null, p_query: null, p_condition: null,
        p_min_price: null, p_max_price: null, p_settlement_id: null,
        p_limit: 8, p_offset: 0
      })
      if (rpcError) throw rpcError
      const rows = await attachProductPhotos(data || []) as Product[]
      setLatestProducts(rows)
      await loadBusinessRatings(rows.map((row: any) => row.business_id))
    } catch (e) {
      console.error('Latest products load failed:', e)
      setLatestProducts([])
    }
  }, [loadBusinessRatings])

  useEffect(() => { void loadLatestProducts() }, [loadLatestProducts])

  const loadData = useCallback(async () => {
    if (!supabase) return
    const { data: auth } = await supabase.auth.getUser()
    const user = auth.user
    if (!user) {
      setProfile(null)
      setBusiness(null)
      setProducts([])
      return
    }

    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('id,full_name,phone,telegram_id,language,role')
      .eq('id', user.id)
      .maybeSingle()
    if (profileError) throw profileError
    if (profileData) {
      setProfile(profileData as Profile)
      if (!localStorage.getItem('tetik-lang') && (profileData.language === 'ky' || profileData.language === 'ru')) setLang(profileData.language)
    } else { setProfile(null) }

    if (profileData?.role === 'admin') {
      const { data: adminRows, error: adminError } = await supabase
        .from('businesses')
        .select('id,name,description,phone,address,status,created_at,created_by')
        .order('created_at', { ascending: false })
      if (adminError) throw adminError
      setAdminBusinesses((adminRows || []) as AdminBusiness[])
    } else {
      setAdminBusinesses([])
    }

    const { data: businessData, error: businessError } = await supabase
      .from('businesses')
      .select('id,name,description,phone,address,status')
      .eq('created_by', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
    if (businessError) throw businessError
    const shop = businessData as Business | null
    setBusiness(shop)
    if (shop) {
      const { data: productData, error: productError } = await supabase
        .from('products')
        .select('id,title,description,condition,price,currency,quantity,oem_number,status,business_id')
        .eq('business_id', shop.id)
        .order('created_at', { ascending: false })
      if (productError) throw productError
      setProducts((productData || []) as Product[])
    } else {
      setProducts([])
    }
  }, [])

  const login = useCallback(async () => {
    setError('')
    if (!supabase) {
      setError(t.noConfig)
      return
    }
    const initData = telegramApp()?.initData
    if (!initData) {
      setError(t.telegramOnly)
      return
    }
    setBusy(true)
    try {
      const { data, error: invokeError } = await supabase.functions.invoke('telegram-auth', { body: { initData } })
      if (invokeError) throw invokeError
      if (!data?.success || !data?.token_hash) throw new Error(data?.error || t.error)
      const { error: otpError } = await supabase.auth.verifyOtp({
        token_hash: data.token_hash,
        type: data.type || 'magiclink'
      })
      if (otpError) throw otpError
      await loadData()
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }, [loadData, t.error, t.noConfig, t.telegramOnly])

  useEffect(() => {
    const tg = telegramApp()
    tg?.ready?.()
    tg?.expand?.()
    let alive = true
    const init = async () => {
      try {
        if (supabase) await loadData()
        if (alive && supabase) {
          const { data } = await supabase.auth.getUser()
          if (!data.user && tg?.initData) await login()
        }
      } catch (e) {
        if (alive) setError((e as Error).message)
      } finally {
        if (alive) setLoading(false)
      }
    }
    void init()
    if (!supabase) return () => { alive = false }
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setProfile(null)
        setBusiness(null)
        setProducts([])
      } else {
        void loadData()
      }
    })
    return () => {
      alive = false
      listener.subscription.unsubscribe()
    }
  }, [loadData, login])

  const createShop = async () => {
    setError('')
    setNotice('')
    if (!supabase || !profile) {
      setError(t.loginRequired)
      return
    }
    if (!shopName.trim() || !shopPhone.trim() || !shopAddress.trim()) {
      setError(t.required)
      return
    }
    setBusy(true)
    try {
      const { data: auth } = await supabase.auth.getUser()
      if (!auth.user) throw new Error(t.loginRequired)
      const { error: insertError } = await supabase.from('businesses').insert({
        name: shopName.trim(),
        phone: shopPhone.trim(),
        address: shopAddress.trim(),
        description: shopDescription.trim() || null,
        created_by: auth.user.id,
        status: 'pending'
      })
      if (insertError) throw insertError
      setNotice(t.successShop)
      setShopName('')
      setShopPhone('')
      setShopAddress('')
      setShopDescription('')
      await loadData()
      setTab('shop')
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const publishProduct = async () => {
    setError('')
    setNotice('')
    if (!supabase || !profile) {
      setError(t.loginRequired)
      return
    }
    if (!business || business.status !== 'approved') {
      setError(t.shopFirst)
      return
    }
    if (!productTitle.trim() || !productCategoryId || !productPrice || Number(productPrice) <= 0 || Number(productQuantity) < 1) {
      setError(t.required)
      return
    }
    setBusy(true)
    try {
      const payload = {
        business_id: business.id,
        category_id: productSubcategoryId || productCategoryId || null,
        title: productTitle.trim(),
        description: productDescription.trim() || null,
        oem_number: productOem.trim() || null,
        condition: productCondition,
        quality: 'unknown',
        warranty_days: 0,
        price: Number(productPrice),
        currency: 'KGS',
        quantity: Number(productQuantity),
        status: 'active'
      }
      let productId = editingProductId
      if (editingProductId) {
        const result = await supabase.from('products').update(payload).eq('id', editingProductId).eq('business_id', business.id).select('id').single()
        if (result.error) throw result.error
        productId = result.data.id
      } else {
        const result = await supabase.from('products').insert(payload).select('id').single()
        if (result.error) throw result.error
        productId = result.data.id
      }
      if (productId && productModelId) {
        const compatibilityPayload = {
          product_id: productId,
          model_id: productModelId,
          year_from: productYearFrom ? Number(productYearFrom) : null,
          year_to: productYearTo ? Number(productYearTo) : null
        }
        const { data: existingCompatibility, error: compatibilityLookupError } = await supabase
          .from('product_compatibility').select('id').eq('product_id', productId).eq('model_id', productModelId).maybeSingle()
        if (compatibilityLookupError) throw compatibilityLookupError
        const compatibilityResult = existingCompatibility
          ? await supabase.from('product_compatibility').update({ year_from: compatibilityPayload.year_from, year_to: compatibilityPayload.year_to }).eq('id', existingCompatibility.id)
          : await supabase.from('product_compatibility').insert(compatibilityPayload)
        if (compatibilityResult.error) throw compatibilityResult.error
      }
      if (productImages.length) {
        if (!productId) throw new Error(lang === 'ky' ? 'Тетиктин ID номери алынган жок.' : 'Не удалось получить ID товара.')
        const imageRows: { product_id: string; image_url: string; sort_order: number }[] = []
        for (let i = 0; i < productImages.length; i++) {
          const file = productImages[i]
          const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
          const path = `${business.id}/${productId}/${crypto.randomUUID()}.${ext}`
          const { error: uploadError } = await supabase.storage.from('product-images').upload(path, file, { cacheControl: '3600', upsert: false, contentType: file.type })
          if (uploadError) throw new Error((lang === 'ky' ? 'Сүрөт жүктөлгөн жок: ' : 'Не удалось загрузить фото: ') + uploadError.message)
          const { data: publicData } = supabase.storage.from('product-images').getPublicUrl(path)
          const imageUrl = publicData?.publicUrl
          if (!imageUrl) throw new Error(lang === 'ky' ? 'Сүрөттүн шилтемеси алынган жок.' : 'Не удалось получить ссылку на фото.')
          imageRows.push({ product_id: productId, image_url: imageUrl, sort_order: i })
        }
        const { error: imageInsertError } = await supabase.from('product_images').insert(imageRows)
        if (imageInsertError) throw new Error((lang === 'ky' ? 'Сүрөт шилтемесин сактоо катасы: ' : 'Ошибка сохранения фото: ') + imageInsertError.message)
      }
      setNotice(editingProductId ? (lang === 'ky' ? 'Жарыя жаңыртылды.' : 'Объявление обновлено.') : t.successProduct)
      setEditingProductId(null)
      setProductTitle('')
      setProductDescription('')
      setProductOem('')
      setProductPrice('')
      setProductQuantity('1')
      setProductCategoryId('')
      setProductSubcategoryId('')
      setProductBrandId('')
      setProductModelId('')
      setProductYearFrom('')
      setProductYearTo('')
      setProductImages([])
      await loadData()
      await loadLatestProducts()
      setTab('shop')
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const startEditProduct = (product: Product) => {
    setEditingProductId(product.id)
    setProductTitle(product.title)
    setProductDescription(product.description || '')
    setProductOem(product.oem_number || '')
    setProductPrice(String(product.price))
    setProductQuantity(String(product.quantity))
    setProductCondition(product.condition || 'used')
    setMode('seller')
    setTab('add')
  }

  const deleteProduct = async (productId: string) => {
    if (!supabase || !business) return
    const confirmed = window.confirm(lang === 'ky' ? 'Бул жарыяны өчүрөсүзбү?' : 'Удалить это объявление?')
    if (!confirmed) return
    setBusy(true)
    setError('')
    try {
      const { error: updateError } = await supabase.from('products')
        .update({ status: 'hidden', quantity: 0 })
        .eq('id', productId)
        .eq('business_id', business.id)
      if (updateError) throw updateError
      setNotice(lang === 'ky' ? 'Жарыя өчүрүлдү.' : 'Объявление удалено.')
      await loadData()
      await loadLatestProducts()
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const runSearch = async (categoryOverride?: string | null) => {
    setError('')
    setSearched(true)
    if (!supabase) {
      setError(t.noConfig)
      return
    }
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError(t.required)
      return
    }
    setBusy(true)
    try {
      const selectedCategory = categoryOverride !== undefined
        ? categoryOverride
        : (searchSubcategoryId || searchCategoryId || null)
      const { data, error: rpcError } = await supabase.rpc('search_products_v2', {
        p_brand_id: searchBrandId || null,
        p_model_id: searchModelId || null,
        p_vehicle_year: searchYear ? Number(searchYear) : null,
        p_category_id: selectedCategory,
        p_query: query.trim() || null,
        p_condition: condition || null,
        p_min_price: minPrice ? Number(minPrice) : null,
        p_max_price: maxPrice ? Number(maxPrice) : null,
        p_settlement_id: null,
        p_region_id: searchRegionId || null,
        p_limit: 50,
        p_offset: 0
      })
      if (rpcError) throw rpcError
      let filteredRows = (data || []) as Product[]
      // The RPC already filters by region. Apply the selected district/community/settlement
      // against businesses so existing search_products_v2 signatures remain compatible.
      if (searchDistrictId || searchCommunityId || searchSettlementId) {
        let businessQuery = supabase.from('businesses').select('id')
        if (searchSettlementId) businessQuery = businessQuery.eq('settlement_id', searchSettlementId)
        else if (searchCommunityId) businessQuery = businessQuery.eq('community_id', searchCommunityId)
        else if (searchDistrictId) businessQuery = businessQuery.eq('district_id', searchDistrictId)
        if (searchRegionId) businessQuery = businessQuery.eq('region_id', searchRegionId)
        const { data: businessRows, error: businessError } = await businessQuery
        if (businessError) throw businessError
        const allowedBusinessIds = new Set((businessRows || []).map((row: any) => row.id))
        filteredRows = filteredRows.filter((row: any) => allowedBusinessIds.has(row.business_id))
      }
      const rows = await attachProductPhotos(filteredRows) as Product[]
      setSearchResults(rows)
      await loadBusinessRatings(rows.map((row: any) => row.business_id))
    } catch (e) {
      setError((e as Error).message || t.error)
      setSearchResults([])
    } finally {
      setBusy(false)
    }
  }

  const sendRequest = async () => {
    setError('')
    setNotice('')
    if (!supabase || !profile) {
      setError(t.loginRequired)
      return
    }
    if (!requestTitle.trim()) {
      setError(t.required)
      return
    }
    setBusy(true)
    try {
      const { data: auth } = await supabase.auth.getUser()
      if (!auth.user) throw new Error(t.loginRequired)
      const { error: insertError } = await supabase.from('requests').insert({
        customer_id: auth.user.id,
        part_name: requestTitle.trim(),
        description: requestDescription.trim() || null,
        budget: requestBudget ? Number(requestBudget) : null,
        status: 'open'
      })
      if (insertError) throw insertError
      setNotice(t.requestSent)
      setRequestTitle('')
      setRequestDescription('')
      setRequestBudget('')
      setTab('offers')
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const loadOffersData = useCallback(async () => {
    if (!supabase || !profile) { setMyRequests([]); setOpenRequests([]); setMyOffers([]); return }
    try {
      if (mode === 'customer') {
        const { data, error: reqError } = await supabase.from('requests')
          .select('id,customer_id,part_name,description,budget,status,created_at')
          .eq('customer_id', profile.id).order('created_at', { ascending: false })
        if (reqError) throw reqError
        const rows = (data || []) as PartRequest[]
        setMyRequests(rows); setOpenRequests([])
        if (rows.length) {
          const { data: offersData, error: offersError } = await supabase.from('offers')
            .select('id,request_id,business_id,product_id,price,condition,description,delivery_available,warranty_days,status,created_at,business:businesses(name,phone,address)')
            .in('request_id', rows.map(r => r.id)).order('created_at', { ascending: false })
          if (offersError) throw offersError
          setMyOffers((offersData || []) as unknown as PartOffer[])
        } else setMyOffers([])
      } else {
        setMyRequests([]); setMyOffers([])
        if (business?.status === 'approved') {
          const { data, error: reqError } = await supabase.from('requests')
            .select('id,customer_id,part_name,description,budget,status,created_at')
            .eq('status', 'open').order('created_at', { ascending: false })
          if (reqError) throw reqError
          setOpenRequests((data || []) as PartRequest[])
        } else setOpenRequests([])
      }
    } catch (e) { setError((e as Error).message || t.error) }
  }, [profile, mode, business, lang])

  useEffect(() => { if (tab === 'offers') void loadOffersData() }, [tab, loadOffersData])

  // Keep the seller's open-request inbox fresh while it is on screen.
  // The 15-second refresh works even when Supabase Realtime is not enabled.
  useEffect(() => {
    if (tab !== 'offers' || mode !== 'seller' || business?.status !== 'approved' || !supabase) return
    const timer = window.setInterval(() => { void loadOffersData() }, 15000)
    return () => window.clearInterval(timer)
  }, [tab, mode, business?.status, loadOffersData])

  const sendOffer = async (request: PartRequest) => {
    if (!supabase || !profile || !business || business.status !== 'approved') { setError(t.shopFirst); return }
    const draft = offerDrafts[request.id] || { price: '', condition: 'used', description: '', delivery: false, warranty: '0' }
    const price = Number(draft.price); const warranty = Number(draft.warranty || 0)
    if (!draft.price || !Number.isFinite(price) || price < 0 || !Number.isInteger(warranty) || warranty < 0) { setError(t.required); return }
    setBusy(true); setError(''); setNotice('')
    try {
      const { error: insertError } = await supabase.from('offers').insert({ request_id: request.id, business_id: business.id, price, condition: draft.condition, description: draft.description.trim() || null, delivery_available: draft.delivery, warranty_days: warranty, status: 'active' })
      if (insertError) throw insertError
      setNotice(t.offerSent)
      setOfferDrafts(prev => ({ ...prev, [request.id]: { price: '', condition: 'used', description: '', delivery: false, warranty: '0' } }))
      await loadOffersData()
    } catch (e) { setError((e as Error).message || t.error) } finally { setBusy(false) }
  }

  const loadMyOrders = useCallback(async () => {
    if (!supabase || !profile) { setMyOrders([]); return }
    setOrdersLoading(true)
    try {
      let request = supabase.from('orders')
        .select('id,customer_id,business_id,product_id,offer_id,quantity,unit_price,delivery_method,delivery_address,customer_phone,status,created_at,product:products(title),business:businesses(name)')
        .order('created_at', { ascending: false })
        .limit(100)
      if (mode === 'customer') request = request.eq('customer_id', profile.id)
      else if (business?.id) request = request.eq('business_id', business.id)
      else { setMyOrders([]); return }
      const { data, error: ordersError } = await request
      if (ordersError) throw ordersError
      setMyOrders((data || []) as unknown as OrderRow[])
      if (mode === 'customer' && data?.length) {
        const ids = (data as any[]).map(row => row.id)
        const { data: reviewsData, error: reviewsError } = await supabase
          .from('reviews').select('order_id').in('order_id', ids).eq('customer_id', profile.id)
        if (reviewsError) throw reviewsError
        setReviewedOrderIds((reviewsData || []).map((row: any) => row.order_id))
      } else {
        setReviewedOrderIds([])
      }
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setOrdersLoading(false)
    }
  }, [profile, mode, business, lang])

  useEffect(() => {
    if (tab === 'offers' && profile) void loadMyOrders()
  }, [tab, profile, mode, business, loadMyOrders])

  const changeOrderStatus = async (order: OrderRow, nextStatus: string) => {
    if (!supabase || !profile || busy) return
    const confirmText = nextStatus === 'cancelled'
      ? (lang === 'ky' ? 'Заказды жокко чыгарасызбы?' : 'Отменить этот заказ?')
      : (lang === 'ky' ? 'Заказдын статусун өзгөртөбүзбү?' : 'Изменить статус заказа?')
    if (!window.confirm(confirmText)) return
    setBusy(true); setError(''); setNotice('')
    try {
      const { error: rpcError } = await supabase.rpc('update_order_status', {
        p_order_id: order.id,
        p_new_status: nextStatus
      })
      if (rpcError) throw rpcError
      setNotice(t.orderUpdated)
      await loadMyOrders()
      await loadLatestProducts()
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const submitOrderReview = async (order: OrderRow) => {
    if (!supabase || !profile || busy) return
    if (order.status !== 'completed') { setError(t.reviewNeedComplete); return }
    if (reviewedOrderIds.includes(order.id)) { setError(t.reviewAlready); return }
    const draft = reviewDrafts[order.id] || { rating: 5, comment: '' }
    if (!Number.isInteger(draft.rating) || draft.rating < 1 || draft.rating > 5) { setError(t.required); return }
    setBusy(true); setError(''); setNotice('')
    try {
      const { error: rpcError } = await supabase.rpc('submit_business_review', {
        p_order_id: order.id,
        p_rating: draft.rating,
        p_comment: draft.comment.trim() || null
      })
      if (rpcError) {
        const message = rpcError.message || ''
        if (/duplicate|unique|already|уже/i.test(message)) throw new Error(t.reviewAlready)
        throw rpcError
      }
      setReviewedOrderIds(prev => [...prev, order.id])
      setNotice(t.reviewSent)
    } catch (e) { setError((e as Error).message || t.error) }
    finally { setBusy(false) }
  }

  const loadUnreadNotificationCount = useCallback(async () => {
    if (!supabase || !profile) {
      setUnreadNotificationCount(0)
      return
    }
    const { count, error: countError } = await supabase
      .from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', profile.id)
      .eq('is_read', false)

    if (countError) {
      console.warn('Unread notification count load failed:', countError.message)
      return
    }
    setUnreadNotificationCount(count || 0)
  }, [profile?.id])

  useEffect(() => {
    if (!profile) {
      setUnreadNotificationCount(0)
      return
    }
    void loadUnreadNotificationCount()
    const intervalId = window.setInterval(() => {
      void loadUnreadNotificationCount()
    }, 20000)
    return () => window.clearInterval(intervalId)
  }, [profile?.id, loadUnreadNotificationCount])

  const loadNotifications = async () => {
    if (!supabase || !profile) { setError(t.loginRequired); setTab('profile'); return }
    setShowNotifications(true)
    const { data, error: nError } = await supabase.from('notifications').select('id,type,title,message,is_read,created_at').eq('user_id', profile.id).order('created_at', { ascending: false }).limit(30)
    if (nError) setError(nError.message)
    else {
      setNotifications(data || [])
      await loadUnreadNotificationCount()
    }
  }

  const markNotificationRead = async (id: string) => {
    if (!supabase || !profile) return
    const { error: nError } = await supabase.from('notifications').update({ is_read: true, read_at: new Date().toISOString() }).eq('id', id).eq('user_id', profile.id)
    if (nError) setError(nError.message)
    else {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n))
      setUnreadNotificationCount(prev => Math.max(0, prev - 1))
    }
  }

  const reviewBusiness = async (businessId: string, status: 'approved' | 'rejected') => {
    if (!supabase || profile?.role !== 'admin') {
      setError(lang === 'ky' ? 'Администратор уруксаты талап кылынат.' : 'Требуются права администратора.')
      return
    }
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const { error: updateError } = await supabase
        .from('businesses')
        .update({ status })
        .eq('id', businessId)
      if (updateError) throw updateError
      setNotice(status === 'approved' ? t.approvedNotice : t.rejectedNotice)
      await loadData()
    } catch (e) {
      setError((e as Error).message || t.error)
    } finally {
      setBusy(false)
    }
  }

  const logout = async () => {
    if (!supabase) return
    if (!window.confirm(t.logoutConfirm)) return
    await supabase.auth.signOut()
    setProfile(null)
    setBusiness(null)
    setProducts([])
  }

  const openProductDetails = async (row: any) => {
    const id = row.product_id || row.id
    if (!id || !supabase) return
    setDetailLoading(true)
    setSelectedProduct({ ...row, id })
    try {
      const { data, error: detailError } = await supabase
        .from('products')
        .select('id,title,description,condition,quality,price,currency,quantity,oem_number,sku,warranty_days,status,business_id,business:businesses(name,phone,address)')
        .eq('id', id)
        .maybeSingle()
      if (detailError) throw detailError
      if (!data) throw new Error(lang === 'ky' ? 'Жарыя табылган жок.' : 'Объявление не найдено.')
      const { data: photos, error: photosError } = await supabase
        .from('product_images')
        .select('image_url,sort_order')
        .eq('product_id', id)
        .order('sort_order', { ascending: true })
      if (photosError) console.warn('Product detail photos load failed:', photosError)
      setSelectedProduct({ ...data, photos: (photos || []).map((x: any) => x.image_url).filter(Boolean) })
      await loadBusinessRatings([data.business_id])
    } catch (e: any) {
      setError(e?.message || t.error)
      setSelectedProduct(null)
    } finally {
      setDetailLoading(false)
    }
  }

  const submitProductOrder = async () => {
    if (!supabase || !selectedProduct?.id) return
    if (!profile) {
      setError(t.loginRequired)
      return
    }
    const quantity = Number(orderQuantity)
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > Number(selectedProduct.quantity || 0)) {
      setError(lang === 'ky' ? 'Заказ санын туура көрсөтүңүз.' : 'Укажите корректное количество заказа.')
      return
    }
    if (orderDelivery === 'delivery' && !orderAddress.trim()) {
      setError(lang === 'ky' ? 'Жеткирүү дарегин жазыңыз.' : 'Укажите адрес доставки.')
      return
    }
    setOrderBusy(true)
    setError('')
    setNotice('')
    try {
      const { data, error: orderError } = await supabase.rpc('create_product_order', {
        p_product_id: selectedProduct.id,
        p_quantity: quantity,
        p_delivery_method: orderDelivery,
        p_delivery_address: orderDelivery === 'delivery' ? orderAddress.trim() : null,
        p_customer_phone: profile.phone || null
      })
      if (orderError) throw orderError
      if (!data) throw new Error(t.orderFailed)
      setSelectedProduct(null)
      setOrderQuantity('1')
      setOrderAddress('')
      setOrderDelivery('pickup')
      setNotice(`${t.orderSuccess} № ${String(data).slice(0, 8)}`)
      await loadLatestProducts()
      if (searched) await runSearch()
    } catch (e: any) {
      const message = String(e?.message || '')
      if (message.includes('INSUFFICIENT_STOCK')) setError(lang === 'ky' ? 'Кампада жетиштүү товар жок.' : 'Недостаточно товара на складе.')
      else if (message.includes('PRODUCT_NOT_AVAILABLE')) setError(lang === 'ky' ? 'Бул товар эми жеткиликтүү эмес.' : 'Этот товар больше недоступен.')
      else if (message.includes('AUTH_REQUIRED')) setError(t.loginRequired)
      else setError(message || t.orderFailed)
    } finally {
      setOrderBusy(false)
    }
  }

  const filteredAdminBusinesses = useMemo(() => adminBusinesses.filter(item => {
    const matchesStatus = adminFilter === 'all' || item.status === adminFilter
    const needle = adminSearch.trim().toLowerCase()
    const matchesSearch = !needle || `${item.name} ${item.phone || ''} ${item.address || ''}`.toLowerCase().includes(needle)
    return matchesStatus && matchesSearch
  }), [adminBusinesses, adminFilter, adminSearch])

  const visibleProducts = useMemo(() => products.filter(p => p.status === 'active' || p.status === 'sold'), [products])
  const nav = [
    { id: 'home' as Tab, icon: Home, label: t.home },
    { id: 'search' as Tab, icon: Search, label: t.search },
    { id: 'add' as Tab, icon: Plus, label: t.add },
    { id: 'offers' as Tab, icon: MessageCircle, label: t.offers },
    { id: 'profile' as Tab, icon: UserRound, label: t.profile }
  ]

  const openRequest = () => {
    setTab('add')
    setMode('customer')
  }

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="mark">T</div>
          <div><b>TETIK<span>.CAR</span></b><small>ТАП. САЛЫШТЫР. САТЫП АЛ.</small></div>
        </div>
        <div className="actions">
          <button
            className="icon"
            aria-label={lang === 'ky' ? `Билдирүүлөр${unreadNotificationCount ? `, окулбаганы ${unreadNotificationCount}` : ''}` : `Уведомления${unreadNotificationCount ? `, непрочитанных ${unreadNotificationCount}` : ''}`}
            onClick={() => void loadNotifications()}
            style={{ position: 'relative' }}
          >
            <Bell size={19} />
            {unreadNotificationCount > 0 && (
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -5,
                  right: -5,
                  minWidth: 17,
                  height: 17,
                  padding: '0 4px',
                  borderRadius: 10,
                  background: '#e53935',
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  lineHeight: '17px',
                  textAlign: 'center',
                  boxSizing: 'border-box'
                }}
              >
                {unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}
              </span>
            )}
          </button>
          <button className="lang" aria-label={lang === 'ky' ? 'Русский язык' : 'Кыргыз тили'} onClick={() => setLang(lang === 'ky' ? 'ru' : 'ky')}><Languages size={16} />{lang.toUpperCase()}</button>
        </div>
      </header>

      <main>
        {tab === 'home' && (
          <>
            <button className="location" onClick={() => setTab('search')}><MapPin size={16} />{(regions.find(r => r.id === searchRegionId)?.[lang === 'ky' ? 'name_ky' : 'name_ru']) || t.city}<ChevronRight size={16} /></button>
            <section className="hero">
              <div><span className="eyebrow">AUTO PARTS MARKETPLACE</span><h1>{t.heroTitle}</h1><p>{t.heroSub}</p></div>
              <CarFront className="car" size={82} />
            </section>
            <section className="searchbox">
              <div className="searchrow"><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.searchPlaceholder} /><button className="filter" onClick={() => setTab('search')}><Wrench size={18} /></button></div>
              <button className="primary" onClick={() => { setTab('search'); void runSearch() }}>{t.searchNow}<ArrowRight size={18} /></button>
            </section>
            <section className="section">
              <div className="heading"><div><span className="kicker">CATALOG</span><h2>{t.categories}</h2></div><button className="link" onClick={() => setTab('search')}>{t.all}<ChevronRight size={15} /></button></div>
<div className="cats category-text-list" aria-label={lang === 'ky' ? 'Категориялар. Оңго же солго жылдырыңыз' : 'Категории. Листайте вправо или влево'}>
  <button className={`cat category-text-item ${!searchCategoryId ? 'active' : ''}`} onClick={() => { setSearchCategoryId(''); setSearchSubcategoryId(''); setTab('search'); void runSearch(null) }}>
    {lang === 'ky' ? 'Баары' : 'Все'}
  </button>
  {mainCategories.map(c => {
    const active = searchCategoryId === c.id
    return (
      <button className={`cat category-text-item ${active ? 'active' : ''}`} key={c.id} onClick={() => {
        setSearchCategoryId(c.id)
        setSearchSubcategoryId('')
        setTab('search')
        void runSearch(c.id)
      }}>
        {catalogLabel(c, lang)}
      </button>
    )
  })}
</div>
            </section>
            <section className="request"><span className="kicker">SMART REQUEST</span><h2>{t.requestTitle}</h2><p>{t.requestSub}</p><button onClick={openRequest}>{t.request}<ArrowRight size={16} /></button></section>
            <section className="section"><div className="heading"><div><span className="kicker">FRESH PARTS</span><h2>{t.latest}</h2></div><button className="link" onClick={() => setTab('search')}>{t.all}<ChevronRight size={15} /></button></div>
              {latestProducts.length ? latestProducts.map((p: any) => <article className="product-result product-result-clickable" key={p.product_id || p.id} onClick={() => void openProductDetails(p)} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') void openProductDetails(p) }}>
                {p.photo_url && <img className="product-photo" src={p.photo_url} alt={p.product_title || p.title || 'Тетик'} loading="lazy" />}
                <div className="result-top"><span>{p.product_condition === 'new' || p.condition === 'new' ? t.new : t.used}</span><b>{Number(p.product_price ?? p.price ?? 0).toLocaleString()} сом</b></div>
                <h3>{p.product_title || p.title}</h3>
                {(p.product_oem || p.oem_number) && <small>OEM: {p.product_oem || p.oem_number}</small>}
                <p>{p.business_name || ''}{p.business_address ? ` · ${p.business_address}` : ''}</p>
                <small className="business-rating">{ratingText(p.business_id)}</small>
                {p.business_phone && <a className="product-call" href={`tel:${p.business_phone}`} onClick={e => e.stopPropagation()}>{p.business_phone}</a>}
                <span className="detail-hint">{t.details} <ChevronRight size={14}/></span>
              </article>) : <div className="empty"><Package size={30} /><b>{t.noProducts}</b></div>}
            </section>
          </>
        )}

        {tab === 'search' && (
          <section className="search-page">
            <div className="profile-title"><span className="kicker">PARTS CATALOG</span><h1>{t.searchTitle}</h1></div>
            <div className="search-panel">
              <label className="field-label">{t.searchPlaceholder}</label>
              <input className="full-input" value={query} onChange={e => setQuery(e.target.value)} placeholder={t.searchPlaceholder} />
              <div className="panel-divider" />
              <label className="field-label">{lang === 'ky' ? 'Аймак' : 'Регион'}</label>
              <select className="full-input" value={searchRegionId} onChange={e => setSearchRegionId(e.target.value)}>
                <option value="">{lang === 'ky' ? 'Бардык аймактар' : 'Все регионы'}</option>
                {regions.map(region => <option key={region.id} value={region.id}>{(lang === 'ky' ? region.name_ky : region.name_ru) || region.name_ky || region.name_ru || region.code}</option>)}
              </select>
              {searchRegionId && districts.length > 0 && <>
                <label className="field-label form-gap">{lang === 'ky' ? 'Район' : 'Район'}</label>
                <select className="full-input" value={searchDistrictId} onChange={e => setSearchDistrictId(e.target.value)}>
                  <option value="">{lang === 'ky' ? 'Бардык райондор' : 'Все районы'}</option>
                  {districts.map(row => <option key={row.id} value={row.id}>{(lang === 'ky' ? row.name_ky : row.name_ru) || row.name_ky || row.name_ru}</option>)}
                </select>
              </>}
              {searchDistrictId && communities.length > 0 && <>
                <label className="field-label form-gap">{lang === 'ky' ? 'Айыл аймагы' : 'Сельский округ'}</label>
                <select className="full-input" value={searchCommunityId} onChange={e => setSearchCommunityId(e.target.value)}>
                  <option value="">{lang === 'ky' ? 'Бардык айыл аймактары' : 'Все сельские округа'}</option>
                  {communities.map(row => <option key={row.id} value={row.id}>{(lang === 'ky' ? row.name_ky : row.name_ru) || row.name_ky || row.name_ru}</option>)}
                </select>
              </>}
              {searchCommunityId && settlements.length > 0 && <>
                <label className="field-label form-gap">{lang === 'ky' ? 'Калктуу конуш' : 'Населённый пункт'}</label>
                <select className="full-input" value={searchSettlementId} onChange={e => setSearchSettlementId(e.target.value)}>
                  <option value="">{lang === 'ky' ? 'Бардык калктуу конуштар' : 'Все населённые пункты'}</option>
                  {settlements.map(row => <option key={row.id} value={row.id}>{(lang === 'ky' ? row.name_ky : row.name_ru) || row.name_ky || row.name_ru}</option>)}
                </select>
              </>}
              <label className="field-label form-gap">{t.brand}</label>
              <select className="full-input" value={searchBrandId} onChange={e => { setSearchBrandId(e.target.value); setSearchModelId('') }}>
                <option value="">{t.all} {t.brand.toLowerCase()}</option>
                {vehicleBrands.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}
              </select>
              <label className="field-label form-gap">{t.model}</label>
              <select className="full-input" value={searchModelId} onChange={e => setSearchModelId(e.target.value)}>
                <option value="">{t.all} {t.model.toLowerCase()}</option>
                {searchModels.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}
              </select>
              <label className="field-label form-gap">{lang === 'ky' ? 'Чыгарылган жылы' : 'Год выпуска'}</label>
              <input className="full-input" inputMode="numeric" value={searchYear} onChange={e => setSearchYear(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} placeholder="2018" />
              <label className="field-label form-gap">{t.categories}</label>
              <select className="full-input" value={searchCategoryId} onChange={e => { setSearchCategoryId(e.target.value); setSearchSubcategoryId('') }}>
                <option value="">{t.all}</option>
                {mainCategories.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}
              </select>
              {searchSubcategories.length > 0 && <select className="full-input form-gap" value={searchSubcategoryId} onChange={e => setSearchSubcategoryId(e.target.value)}><option value="">{lang === 'ky' ? 'Бардык подкатегориялар' : 'Все подкатегории'}</option>{searchSubcategories.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}</select>}
              <div className="panel-divider" />
              <label className="field-label">{t.condition}</label>
              <div className="choice-row">
                <button className={!condition ? 'chosen' : ''} onClick={() => setCondition('')}>{t.any}</button>
                <button className={condition === 'new' ? 'chosen' : ''} onClick={() => setCondition('new')}>{t.new}</button>
                <button className={condition === 'used' ? 'chosen' : ''} onClick={() => setCondition('used')}>{t.used}</button>
              </div>
              <label className="field-label price-label">{t.minPrice} / {t.maxPrice}</label>
              <div className="form-grid two">
                <input className="full-input" inputMode="numeric" value={minPrice} onChange={e => setMinPrice(e.target.value.replace(/[^0-9]/g, ''))} placeholder={t.minPrice} />
                <input className="full-input" inputMode="numeric" value={maxPrice} onChange={e => setMaxPrice(e.target.value.replace(/[^0-9]/g, ''))} placeholder={t.maxPrice} />
              </div>
              <button className="primary search-submit" onClick={() => void runSearch()} disabled={busy}>{busy ? t.loading : t.find}<ArrowRight size={18} /></button>
            </div>
            {searched && <h3 className="results-head">{t.results}: {searchResults.length}</h3>}
            {searchResults.map((p: any) => <article className="product-result product-result-clickable" key={p.product_id || p.id} onClick={() => void openProductDetails(p)} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') void openProductDetails(p) }}>
              {p.photo_url && <img className="product-photo" src={p.photo_url} alt={p.product_title || p.title || 'Тетик'} loading="lazy" />}
              <div className="result-top"><span>{p.product_condition === 'new' || p.condition === 'new' ? t.new : t.used}</span><b>{Number(p.product_price ?? p.price ?? 0).toLocaleString()} сом</b></div>
              <h3>{p.product_title || p.title}</h3>
              {(p.product_oem || p.oem_number) && <small>OEM: {p.product_oem || p.oem_number}</small>}
              <p>{p.business_name || ''} {p.business_address ? `· ${p.business_address}` : ''}</p>
              <small className="business-rating">{ratingText(p.business_id)}</small>
              <span className="detail-hint">{t.details} <ChevronRight size={14}/></span>
            </article>)}
            {searched && !busy && !searchResults.length && !error && <div className="empty"><Package size={28} /><b>{t.noResults}</b></div>}
          </section>
        )}

        {tab === 'add' && (
          <section className="search-page">
            <div className="profile-title"><span className="kicker">TETIK.CAR</span><h1>{mode === 'seller' ? t.addTitle : t.request}</h1></div>
            {profile && <div className="mode-switch"><button className={mode === 'customer' ? 'chosen' : ''} onClick={() => setMode('customer')}>{t.customer}</button><button className={mode === 'seller' ? 'chosen' : ''} onClick={() => setMode('seller')}>{t.seller}</button></div>}
            {!profile && <div className="profile-card"><p>{t.loginRequired}</p><button className="primary" onClick={() => setTab('profile')}>{t.signIn}</button></div>}
            {profile && mode === 'seller' && (!business || business.status !== 'approved') && (
              <div className="profile-card">
                <h2>{t.openShop}</h2><p>{t.shopFirst}</p>
                <input className="full-input" value={shopName} onChange={e => setShopName(e.target.value)} placeholder={t.shopName} />
                <input className="full-input form-gap" value={shopPhone} onChange={e => setShopPhone(e.target.value)} placeholder={t.phone} />
                <input className="full-input form-gap" value={shopAddress} onChange={e => setShopAddress(e.target.value)} placeholder={t.address} />
                <textarea className="full-input form-gap" value={shopDescription} onChange={e => setShopDescription(e.target.value)} placeholder={t.description} rows={3} />
                <button className="primary form-gap" disabled={busy} onClick={() => void createShop()}>{busy ? t.loading : t.createShop}</button>
              </div>
            )}
            {profile && mode === 'seller' && business?.status === 'approved' && (
              <div className="profile-card">
                <h2>{editingProductId ? (lang === 'ky' ? 'Жарыяны оңдоо' : 'Изменить объявление') : t.addTitle}</h2>
                <input className="full-input" value={productTitle} onChange={e => setProductTitle(e.target.value)} placeholder={t.productTitle} />
                <input className="full-input form-gap" value={productOem} onChange={e => setProductOem(e.target.value)} placeholder={t.oem} />
                <label className="field-label form-gap">{t.categories}</label>
                <select className="full-input" value={productCategoryId} onChange={e => { setProductCategoryId(e.target.value); setProductSubcategoryId('') }}><option value="">{lang === 'ky' ? 'Категорияны тандаңыз' : 'Выберите категорию'}</option>{mainCategories.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}</select>
                {productSubcategories.length > 0 && <select className="full-input form-gap" value={productSubcategoryId} onChange={e => setProductSubcategoryId(e.target.value)}><option value="">{lang === 'ky' ? 'Подкатегорияны тандаңыз' : 'Выберите подкатегорию'}</option>{productSubcategories.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}</select>}
                <label className="field-label form-gap">{lang === 'ky' ? 'Кайсы унаага туура келет?' : 'Для какого автомобиля подходит?'}</label>
                <select className="full-input" value={productBrandId} onChange={e => { setProductBrandId(e.target.value); setProductModelId('') }}><option value="">{lang === 'ky' ? 'Марка (милдеттүү эмес)' : 'Марка (необязательно)'}</option>{vehicleBrands.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}</select>
                <select className="full-input form-gap" value={productModelId} onChange={e => setProductModelId(e.target.value)}><option value="">{lang === 'ky' ? 'Модель (милдеттүү эмес)' : 'Модель (необязательно)'}</option>{productModels.map(row => <option key={row.id} value={row.id}>{catalogLabel(row, lang)}</option>)}</select>
                <div className="form-grid two form-gap"><input className="full-input" inputMode="numeric" value={productYearFrom} onChange={e => setProductYearFrom(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} placeholder={lang === 'ky' ? 'Жылдан' : 'Год от'} /><input className="full-input" inputMode="numeric" value={productYearTo} onChange={e => setProductYearTo(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} placeholder={lang === 'ky' ? 'Жылга чейин' : 'Год до'} /></div>
                <textarea className="full-input form-gap" rows={3} value={productDescription} onChange={e => setProductDescription(e.target.value)} placeholder={t.productDesc} />
                <div className="photo-upload form-gap">
                  <label className="field-label" htmlFor="product-photo-input"><ImagePlus size={16} /> {t.uploadPhotos}</label>
                  <input id="product-photo-input" className="photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e => {
                    const chosen = Array.from(e.target.files || [])
                    const valid = chosen.filter(file => file.size <= 5 * 1024 * 1024 && ['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
                    if (valid.length !== chosen.length) setError(lang === 'ky' ? 'JPG, PNG же WEBP сүрөттөрүн гана тандаңыз (ар бири 5 МБга чейин).' : 'Выберите JPG, PNG или WEBP (до 5 МБ каждый).')
                    setProductImages(prev => [...prev, ...valid].slice(0, 5))
                    e.currentTarget.value = ''
                  }} />
                  <small>{t.photoHint}</small>
                  {productImagePreviews.length > 0 && <div className="photo-preview-grid">{productImagePreviews.map((src, index) => <div className="photo-preview" key={`${src}-${index}`}><img src={src} alt={`Product ${index + 1}`} /><button type="button" aria-label={t.removePhoto} onClick={() => setProductImages(prev => prev.filter((_, i) => i !== index))}><X size={14} /></button></div>)}</div>}
                </div>
                <div className="choice-row form-gap"><button className={productCondition === 'new' ? 'chosen' : ''} onClick={() => setProductCondition('new')}>{t.new}</button><button className={productCondition === 'used' ? 'chosen' : ''} onClick={() => setProductCondition('used')}>{t.used}</button></div>
                <div className="form-grid form-gap"><input className="full-input" inputMode="numeric" value={productPrice} onChange={e => setProductPrice(e.target.value.replace(/[^0-9]/g, ''))} placeholder={t.productPrice} /><input className="full-input" inputMode="numeric" value={productQuantity} onChange={e => setProductQuantity(e.target.value.replace(/[^0-9]/g, ''))} placeholder={t.quantity} /></div>
                <button className="primary form-gap" disabled={busy} onClick={() => void publishProduct()}>{busy ? t.loading : editingProductId ? (lang === 'ky' ? 'Сактоо' : 'Сохранить') : t.saveProduct}</button>
                {editingProductId && <button className="secondary-action form-gap" onClick={() => { setEditingProductId(null); setProductTitle(''); setProductDescription(''); setProductOem(''); setProductPrice(''); setProductQuantity('1') }}>{lang === 'ky' ? 'Жокко чыгаруу' : 'Отмена'}</button>}
              </div>
            )}
            {profile && mode === 'customer' && (
              <div className="profile-card">
                <h2>{t.request}</h2>
                <input className="full-input" value={requestTitle} onChange={e => setRequestTitle(e.target.value)} placeholder={t.requestPart} />
                <textarea className="full-input form-gap" rows={3} value={requestDescription} onChange={e => setRequestDescription(e.target.value)} placeholder={t.requestDesc} />
                <input className="full-input form-gap" inputMode="numeric" value={requestBudget} onChange={e => setRequestBudget(e.target.value.replace(/[^0-9]/g, ''))} placeholder={t.budget} />
                <button className="primary form-gap" disabled={busy} onClick={() => void sendRequest()}>{busy ? t.loading : t.sendRequest}</button>
              </div>
            )}
          </section>
        )}

        {tab === 'admin' && profile?.role === 'admin' && (
          <section className="profile-page admin-page">
            <button className="link" onClick={() => setTab('profile')}><ArrowLeft size={15} />{t.back}</button>
            <div className="profile-title"><span className="kicker">ADMINISTRATION</span><h1>{t.adminTitle}</h1><p>{t.adminSubtitle}</p><button className="secondary-action admin-refresh" disabled={busy} onClick={() => void loadData()}>{lang === 'ky' ? 'Маалыматты жаңыртуу' : 'Обновить данные'}</button></div>
            <div className="profile-card">
              <div className="admin-summary">
                <span className="admin-summary-icon"><Store size={20} /></span>
                <div className="admin-summary-total"><strong>{adminBusinesses.length}</strong><small>{t.allShopsCount}</small></div>
                <span className="admin-pending-count">{adminBusinesses.filter(x => x.status === 'pending').length} {t.newApplications}</span>
              </div>
              <input className="full-input admin-search" value={adminSearch} onChange={e => setAdminSearch(e.target.value)} placeholder={t.searchShops} />
              <div className="admin-filter-row">
                {([
                  ['pending', t.pending],
                  ['approved', t.approvedShops],
                  ['rejected', t.rejectedShops],
                  ['all', t.allShops],
                ] as const).map(([key, label]) => (
                  <button key={key} className={`admin-filter ${adminFilter === key ? 'active' : ''}`} onClick={() => setAdminFilter(key)}>{label}</button>
                ))}
              </div>
              {!filteredAdminBusinesses.length && <p className="admin-empty">{t.noPending}</p>}
              {filteredAdminBusinesses.map(item => (
                <article className="product-result admin-shop-card" key={item.id}>
                  <div className="admin-shop-heading">
                    <h3>{item.name}</h3>
                    <span className={`admin-status status-${item.status}`}>{item.status === 'approved' ? t.approved : item.status === 'rejected' ? t.rejected : t.pending}</span>
                  </div>
                  <div className="profile-line"><span>{t.phone}</span><b>{item.phone || '—'}</b></div>
                  <div className="profile-line"><span>{t.address}</span><b>{item.address || '—'}</b></div>
                  {item.description && <p>{item.description}</p>}
                  {item.status === 'pending' && (
                    <div className="form-grid two form-gap">
                      <button className="primary" disabled={busy} onClick={() => void reviewBusiness(item.id, 'approved')}>{t.approve}</button>
                      <button className="secondary-action" disabled={busy} onClick={() => void reviewBusiness(item.id, 'rejected')}>{t.reject}</button>
                    </div>
                  )}
                  {item.status === 'rejected' && (
                    <button className="primary form-gap" disabled={busy} onClick={() => void reviewBusiness(item.id, 'approved')}>{t.approve}</button>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
        {tab === 'shop' && (
          <section className="profile-page">
            <button className="link" onClick={() => setTab('profile')}><ArrowLeft size={15} />{t.back}</button>
            <div className="profile-title"><span className="kicker">SELLER CABINET</span><h1>{t.shop}</h1></div>
            {!business && <div className="profile-card"><Store size={28} /><p>{t.noShop}</p><button className="primary" onClick={() => { setMode('seller'); setTab('add') }}>{t.openShop}</button></div>}
            {business && <div className="profile-card"><div className="profile-avatar"><Store size={30} /></div><h2>{business.name}</h2><div className="business-rating shop-rating">{ratingText(business.id)}</div><div className="profile-line"><span>{t.shopStatus}</span><b>{business.status === 'approved' ? t.approved : business.status === 'rejected' ? t.rejected : t.pending}</b></div><div className="profile-line"><span>{t.phone}</span><b>{business.phone || '—'}</b></div><div className="profile-line"><span>{t.address}</span><b>{business.address || '—'}</b></div><h3>{t.myProducts} ({visibleProducts.length})</h3>{visibleProducts.map(p => <div className="product-result" key={p.id}><div className="result-top"><span>{p.condition === 'new' ? t.new : t.used}</span><b>{Number(p.price).toLocaleString()} сом</b></div><h3>{p.title}</h3>{p.oem_number && <small>OEM: {p.oem_number}</small>}<div className="product-actions"><button onClick={() => startEditProduct(p)}>{lang === 'ky' ? 'Оңдоо' : 'Изменить'}</button><button className="danger-action" disabled={busy} onClick={() => void deleteProduct(p.id)}>{lang === 'ky' ? 'Өчүрүү' : 'Удалить'}</button></div></div>)}{business.status === 'approved' && <button className="primary form-gap" onClick={() => { setMode('seller'); setTab('add') }}><Plus size={17} />{t.addTitle}</button>}</div>}
          </section>
        )}

        {tab === 'offers' && (
          <section className="offers-page">
            <div className="profile-title"><span className="kicker">CUSTOMER & SELLER</span><h1>{t.offers}</h1></div>
            {!profile && <div className="profile-card"><p>{t.loginRequired}</p><button className="primary" onClick={() => setTab('profile')}>{t.signIn}</button></div>}
            {profile && <div className="profile-card orders-panel">
              <div className="offers-heading"><div><h2>{t.myOrders}</h2><p>{mode === 'seller' ? (lang === 'ky' ? 'Дүкөнүңүзгө түшкөн заказдар.' : 'Заказы вашего магазина.') : (lang === 'ky' ? 'Сатып алган тетиктериңиздин абалы.' : 'Статусы заказанных запчастей.')}</p></div><button className="admin-refresh" disabled={ordersLoading} onClick={() => void loadMyOrders()}><RefreshCw size={14}/>{t.refresh}</button></div>
              {ordersLoading && <p className="request-meta">{t.loading}</p>}
              {!ordersLoading && !myOrders.length && <div className="admin-empty">{t.noOrders}</div>}
              {myOrders.map(order => {
                const statusLabels: Record<string, string> = { pending: t.orderPending, confirmed: t.orderConfirmed, ready: t.orderReady, delivering: t.orderDelivering, completed: t.orderComplete, cancelled: t.orderCancelled }
                return <article className="request-card order-card" key={order.id}>
                  <div className="request-card-top"><h3>{order.product?.title || (lang === 'ky' ? 'Тетик' : 'Запчасть')}</h3><span className={`admin-status ${order.status === 'completed' ? 'status-approved' : order.status === 'cancelled' ? 'status-rejected' : ''}`}>{statusLabels[order.status] || order.status}</span></div>
                  <div className="request-meta">№ {order.id.slice(0, 8)} · {new Date(order.created_at).toLocaleDateString(lang === 'ky' ? 'ky-KG' : 'ru-RU')}</div>
                  <div className="request-meta">{t.quantity}: {order.quantity} · {t.productPrice}: {(Number(order.unit_price) * Number(order.quantity)).toLocaleString()} сом</div>
                  <div className="request-meta">{order.delivery_method === 'delivery' ? t.orderDelivery : t.orderPickup}{order.delivery_address ? ` · ${order.delivery_address}` : ''}</div>
                  {mode === 'customer' && order.business?.name && <div className="request-meta">{t.seller}: {order.business.name}</div>}
                  <div className="order-actions">
                    {mode === 'customer' && order.status === 'pending' && <button className="secondary" disabled={busy} onClick={() => void changeOrderStatus(order, 'cancelled')}>{t.orderCancel}</button>}
                    {mode === 'seller' && order.status === 'pending' && <><button className="primary" disabled={busy} onClick={() => void changeOrderStatus(order, 'confirmed')}>{t.orderConfirm}</button><button className="secondary" disabled={busy} onClick={() => void changeOrderStatus(order, 'cancelled')}>{t.orderCancel}</button></>}
                    {mode === 'seller' && order.status === 'confirmed' && <><button className="primary" disabled={busy} onClick={() => void changeOrderStatus(order, 'ready')}>{t.orderReady}</button><button className="secondary" disabled={busy} onClick={() => void changeOrderStatus(order, 'cancelled')}>{t.orderCancel}</button></>}
                    {mode === 'seller' && order.status === 'ready' && <><button className="primary" disabled={busy} onClick={() => void changeOrderStatus(order, 'delivering')}>{t.orderDelivering}</button><button className="primary" disabled={busy} onClick={() => void changeOrderStatus(order, 'completed')}>{t.orderComplete}</button></>}
                    {mode === 'seller' && order.status === 'delivering' && <button className="primary" disabled={busy} onClick={() => void changeOrderStatus(order, 'completed')}>{t.orderComplete}</button>}
                  </div>
                  {mode === 'customer' && order.status === 'completed' && (
                    <div className="order-review">
                      {reviewedOrderIds.includes(order.id) ? <p className="review-done">{t.reviewSent}</p> : <>
                        <h4>{t.reviewTitle}</h4>
                        <label>{t.reviewRating}
                          <select className="full-input" value={reviewDrafts[order.id]?.rating ?? 5} onChange={e => setReviewDrafts(prev => ({ ...prev, [order.id]: { rating: Number(e.target.value), comment: prev[order.id]?.comment || '' } }))}>
                            <option value={5}>5 ★</option><option value={4}>4 ★</option><option value={3}>3 ★</option><option value={2}>2 ★</option><option value={1}>1 ★</option>
                          </select>
                        </label>
                        <label>{t.reviewComment}
                          <textarea className="full-input" rows={3} maxLength={1000} value={reviewDrafts[order.id]?.comment || ''} onChange={e => setReviewDrafts(prev => ({ ...prev, [order.id]: { rating: prev[order.id]?.rating ?? 5, comment: e.target.value } }))} />
                        </label>
                        <button className="primary" disabled={busy} onClick={() => void submitOrderReview(order)}>{busy ? t.loading : t.reviewSubmit}</button>
                      </>}
                    </div>
                  )}
                </article>
              })}
            </div>}
            {profile && mode === 'customer' && <div className="profile-card">
              <div className="offers-heading"><div><h2>{t.myRequests}</h2><p>{lang === 'ky' ? 'Суроо-талаптарыңызга келген дүкөндөрдүн сунуштары.' : 'Предложения магазинов по вашим запросам.'}</p></div><button className="offers-add" onClick={openRequest}><Plus size={16}/>{t.request}</button></div>
              <button className="admin-refresh" disabled={busy} onClick={() => void loadOffersData()}><RefreshCw size={14}/> {t.refresh}</button>
              {!myRequests.length && <div className="admin-empty">{t.noMyRequests}</div>}
              {myRequests.map(r => { const offers = myOffers.filter(o => o.request_id === r.id); return <article className="request-card" key={r.id}>
                <div className="request-card-top"><h3>{r.part_name}</h3><span className={`admin-status ${r.status === 'open' ? 'status-approved' : ''}`}>{r.status}</span></div>
                {r.description && <p>{r.description}</p>}<div className="request-meta">{t.requestBudget}: {r.budget != null ? `${Number(r.budget).toLocaleString()} сом` : '—'} · {t.offersCount}: {offers.length}</div>
                {offers.map(o => <div className="offer-card" key={o.id}><div className="offer-card-head"><b>{o.business?.name || (lang === 'ky' ? 'Дүкөн' : 'Магазин')}</b><strong className="offer-price">{Number(o.price).toLocaleString()} сом</strong></div><div className="request-meta">{o.condition === 'new' ? t.new : t.used} · {o.delivery_available ? t.delivery : (lang === 'ky' ? 'Жеткирүү жок' : 'Без доставки')} · {t.offerWarranty}: {o.warranty_days || 0}</div>{o.description && <p>{o.description}</p>}{o.business?.address && <small className="request-meta">{o.business.address}</small>}{o.business?.phone ? <a className="offer-call" href={`tel:${o.business.phone}`}><Phone size={15}/>{t.contactSeller}: {o.business.phone}</a> : <small className="request-meta">{t.offerNoPhone}</small>}</div>)}
                {!offers.length && <small className="request-meta">{t.waitingOffers}</small>}
              </article> })}
            </div>}
            {profile && mode === 'seller' && <div className="profile-card">
              {!business || business.status !== 'approved' ? <><p>{t.shopFirst}</p><button className="primary" onClick={() => { setMode('seller'); setTab('shop') }}>{t.shop}</button></> : <>
                <h2>{t.openRequests}</h2><p>{lang === 'ky' ? 'Кардарлардын суроо-талаптарын карап, баа сунуштаңыз.' : 'Посмотрите запросы покупателей и предложите свою цену.'}</p><button className="admin-refresh" disabled={busy} onClick={() => void loadOffersData()}><RefreshCw size={14}/> {t.refresh}</button>
                {!openRequests.length && <div className="admin-empty">{t.noRequests}</div>}
                {openRequests.map(r => { const d = offerDrafts[r.id] || { price: '', condition: 'used', description: '', delivery: false, warranty: '0' }; return <article className="request-card" key={r.id}><h3>{r.part_name}</h3>{r.description && <p>{r.description}</p>}<div className="request-meta">{t.requestBudget}: {r.budget != null ? `${Number(r.budget).toLocaleString()} сом` : '—'}</div><div className="offer-form">
                  <label>{t.offerPrice}<input className="full-input" type="number" min="0" value={d.price} onChange={e => setOfferDrafts(prev => ({ ...prev, [r.id]: { ...d, price: e.target.value } }))}/></label>
                  <label>{t.offerCondition}<select className="full-input" value={d.condition} onChange={e => setOfferDrafts(prev => ({ ...prev, [r.id]: { ...d, condition: e.target.value } }))}><option value="used">{t.used}</option><option value="new">{t.new}</option></select></label>
                  <label className="offer-wide">{t.offerDescription}<input className="full-input" value={d.description} onChange={e => setOfferDrafts(prev => ({ ...prev, [r.id]: { ...d, description: e.target.value } }))}/></label>
                  <label>{t.offerWarranty}<input className="full-input" type="number" min="0" value={d.warranty} onChange={e => setOfferDrafts(prev => ({ ...prev, [r.id]: { ...d, warranty: e.target.value } }))}/></label>
                  <label className="offer-check"><input type="checkbox" checked={d.delivery} onChange={e => setOfferDrafts(prev => ({ ...prev, [r.id]: { ...d, delivery: e.target.checked } }))}/>{t.offerDelivery}</label>
                  <button className="primary offer-wide" disabled={busy} onClick={() => void sendOffer(r)}>{busy ? t.loading : t.sendOffer}</button>
                </div></article> })}
              </>}
            </div>}
          </section>
        )}


        {tab === 'profile' && (
          <section className="profile-page">
            <div className="profile-title"><span className="kicker">ACCOUNT</span><h1>{t.profileTitle}</h1></div>
            {loading && <div className="profile-card">{t.loading}</div>}
            {!loading && profile && <div className="profile-card">
              <div className="profile-avatar"><CircleUserRound size={34} /></div>
              <h2>{profile.full_name || 'TETIK.CAR'}</h2>
              <div className="profile-line"><span>{t.phone}</span><b>{profile.phone || '—'}</b></div>
              <div className="profile-line"><span>Telegram ID</span><b>{profile.telegram_id || '—'}</b></div>
              {profile.role === 'admin' && (
                <button className="secondary-action admin-entry" onClick={() => setTab('admin')}>
                  <ShieldCheck size={18} />
                  <span>{t.adminTitle}</span>
                  <ChevronRight size={17} />
                </button>
              )}
              <div className="mode-switch"><button className={mode === 'customer' ? 'chosen' : ''} onClick={() => setMode('customer')}>{t.customer}</button><button className={mode === 'seller' ? 'chosen' : ''} onClick={() => setMode('seller')}>{t.seller}</button></div>
              <button className="secondary-action" onClick={() => setTab('shop')}><Store size={17} />{t.shop}<ChevronRight size={16} /></button>
              <button className="logout" onClick={() => void logout()}><LogOut size={17} />{t.logout}</button>
            </div>}
            {!loading && !profile && <div className="profile-card sign-card"><div className="profile-avatar"><CircleUserRound size={34} /></div><h2>{t.signIn}</h2><p>{t.signInHint}</p><button className="primary" disabled={busy} onClick={() => void login()}>{busy ? t.loading : t.signIn}</button></div>}
          </section>
        )}
        {selectedProduct && <div className="product-detail-backdrop" onClick={() => setSelectedProduct(null)}><section className="product-detail-sheet" onClick={e => e.stopPropagation()}>
          <div className="product-detail-head"><h2>{t.partDetails}</h2><button className="icon" onClick={() => setSelectedProduct(null)} aria-label={t.closeDetails}><X size={19}/></button></div>
          {detailLoading && <div className="admin-empty">{t.loading}</div>}
          {!detailLoading && <>
            {!!selectedProduct.photos?.length && <div className="product-detail-gallery">{selectedProduct.photos.map((url: string, i: number) => <img key={`${url}-${i}`} src={url} alt={selectedProduct.title || 'Тетик'} />)}</div>}
            {!selectedProduct.photos?.length && selectedProduct.photo_url && <img className="product-detail-cover" src={selectedProduct.photo_url} alt={selectedProduct.title || 'Тетик'} />}
            <div className="product-detail-price">{Number(selectedProduct.price ?? selectedProduct.product_price ?? 0).toLocaleString()} {selectedProduct.currency || 'сом'}</div>
            <h2 className="product-detail-title">{selectedProduct.title || selectedProduct.product_title}</h2>
            <div className="product-detail-meta">{(selectedProduct.condition || selectedProduct.product_condition) === 'new' ? t.new : t.used} · {t.stock}: {selectedProduct.quantity ?? '—'}</div>
            {selectedProduct.oem_number && <div className="product-detail-line"><b>OEM</b><span>{selectedProduct.oem_number}</span></div>}
            {selectedProduct.sku && <div className="product-detail-line"><b>SKU</b><span>{selectedProduct.sku}</span></div>}
            {selectedProduct.warranty_days != null && <div className="product-detail-line"><b>{t.warranty}</b><span>{selectedProduct.warranty_days} {lang === 'ky' ? 'күн' : 'дней'}</span></div>}
            <h3>{t.description}</h3><p className="product-detail-description">{selectedProduct.description || t.noDescription}</p>
            {profile && selectedProduct.status === 'active' && Number(selectedProduct.quantity) > 0 && <div className="product-order-box">
              <label>{t.orderQty}<input className="full-input" type="number" min="1" max={selectedProduct.quantity} value={orderQuantity} onChange={e => setOrderQuantity(e.target.value)} /></label>
              <div className="product-order-method"><button type="button" className={orderDelivery === 'pickup' ? 'chosen' : ''} onClick={() => setOrderDelivery('pickup')}>{t.pickup}</button><button type="button" className={orderDelivery === 'delivery' ? 'chosen' : ''} onClick={() => setOrderDelivery('delivery')}>{t.deliveryOrder}</button></div>
              {orderDelivery === 'delivery' && <label>{t.deliveryAddress}<input className="full-input" value={orderAddress} onChange={e => setOrderAddress(e.target.value)} placeholder={t.deliveryAddress} /></label>}
              <button className="primary" disabled={orderBusy} onClick={() => void submitProductOrder()}>{orderBusy ? t.loading : t.orderNow}</button>
            </div>}
            {!profile && <p className="product-order-login">{t.loginRequired}</p>}
            <div className="product-detail-seller"><b>{t.sellerInfo}: {selectedProduct.business?.name || selectedProduct.business_name || '—'}</b><div className="business-rating">{ratingText(selectedProduct.business_id || selectedProduct.business?.id)}</div><p>{selectedProduct.business?.address || selectedProduct.business_address || '—'}</p>
              {(selectedProduct.business?.phone || selectedProduct.business_phone) && <a className="primary product-detail-call" href={`tel:${selectedProduct.business?.phone || selectedProduct.business_phone}`}><Phone size={17}/>{t.callSeller}: {selectedProduct.business?.phone || selectedProduct.business_phone}</a>}
            </div>
          </>}
        </section></div>}
        {showNotifications && <div className="notification-backdrop" onClick={() => setShowNotifications(false)}><section className="notification-sheet" onClick={e => e.stopPropagation()}><div className="notification-sheet-head"><h2>{t.notificationTitle}</h2><button className="icon" onClick={() => setShowNotifications(false)}><X size={18}/></button></div>{!notifications.length && <div className="admin-empty">{t.noNotifications}</div>}{notifications.map(n => <article className={`notification-item ${n.is_read ? '' : 'unread'}`} key={n.id}><div className="notification-title">{n.title || n.type}</div><p>{n.message}</p><small>{new Date(n.created_at).toLocaleString(lang === 'ky' ? 'ky-KG' : 'ru-RU')}</small>{!n.is_read && <button onClick={() => void markNotificationRead(n.id)}>{t.markRead}</button>}</article>)}</section></div>}
        {error && <div className="error-box">{error}</div>}
        {notice && <div className="success-box"><Check size={16} />{notice}<button onClick={() => setNotice('')} aria-label="Close"><X size={15} /></button></div>}
      </main>

      <nav className="bottom">
        {nav.map(({ id, icon: Icon, label }) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><span><Icon size={20} /></span><small>{label}</small></button>)}
      </nav>
    </div>
  )
}
