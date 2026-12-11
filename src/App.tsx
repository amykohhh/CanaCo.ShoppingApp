import { useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  bag: 'M5 7h14l2 14H3L5 7Zm4 2V6a3 3 0 0 1 6 0v3',
  heart: 'M20.8 8.7c0 4.2-8.8 9.8-8.8 9.8S3.2 12.9 3.2 8.7a4.6 4.6 0 0 1 8.8-1.8 4.6 4.6 0 0 1 8.8 1.8Z',
  orders: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  back: 'm14 6-6 6 6 6',
  all: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  cookie: 'M21 12a9 9 0 1 1-9-9c-.2 2 1 3 3 3-.1 2 1 3 3 3 0 2 1.2 3.2 3 3Zm-12-3h.01m-1 6h.01m6 1h.01m-2-4h.01',
  cake: 'M3 13h18v7H3zm0 3c2.5 2.5 4.5 2.5 6 0 2 2.5 4 2.5 6 0 2 2.5 4 2.5 6 0M7 13V8m5 5V8m5 5V8M7 5h.01M12 4h.01M17 5h.01',
  cup: 'M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zm13 1h2a2.5 2.5 0 0 1 0 5h-2M3 22h16M8 2v3m5-3v3',
  gift: 'M3 8h18v4H3zm2 4h14v9H5zm7-4v13m0-13H8a2.5 2.5 0 1 1 2-4zm0 0h4a2.5 2.5 0 1 0-2-4z',
  search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Zm-2 5 5 5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12 5 5L20 7',
  truck: 'M2 5h13v12H2zm13 5h4l3 4v3h-7M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
}
type IconName = keyof typeof paths
function Icon({ name, size = 22, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
function Bloom({ size = 24 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.35">{[0,60,120,180,240,300].map(angle => <path key={angle} d="M16 16C9 11 11 3 16 3s7 8 0 13Z" transform={`rotate(${angle} 16 16)`} />)}<circle cx="16" cy="16" r="1.5" fill="currentColor" /></svg>
}

const categories = [
  { name: 'All treats', icon: 'all' },
  { name: 'Cookies', icon: 'cookie' },
  { name: 'Cakes', icon: 'cake' },
  { name: 'Matcha & tea', icon: 'cup' },
  { name: 'Gift boxes', icon: 'gift' },
] as const
type Category = typeof categories[number]['name']
const products = [
  { id: 'cookie', name: 'Sea Salt Choc Chunk', category: 'Cookies', price: 9, unit: '1 cookie', badge: 'BAKEHOUSE FAVOURITE', description: 'A golden, crisp edge and a soft centre folded with generous chunks of dark chocolate. Finished with a little flaky sea salt.' },
  { id: 'matcha', name: 'Iced Matcha Latte', category: 'Matcha & tea', price: 15, unit: '1 drink', badge: '', description: 'Japanese matcha, whisked to order and poured over cold milk and ice. Earthy, creamy and gently sweet.' },
  { id: 'cake', name: 'Basque Burnt Cheesecake', category: 'Cakes', price: 18, unit: '1 slice', badge: '', description: 'Deeply caramelised on top and silky in the middle. Our take on the Basque classic, baked slowly and served by the slice.' },
  { id: 'gift', name: 'The Little Cana Box', category: 'Gift boxes', price: 58, unit: '1 box', badge: 'MADE FOR GIFTING', description: 'Six of our signature Sea Salt Choc Chunk cookies, tucked into a ribbon-tied Cana Blue box. A thoughtful little gift for any day.' },
  { id: 'hojicha', name: 'Iced Hojicha Latte', category: 'Matcha & tea', price: 15, unit: '1 drink', badge: '', description: 'Roasted Japanese green tea with toasty notes, poured over cold milk and ice.' },
] as const
type Product = typeof products[number]
type ProductId = Product['id']
type View = 'Home' | 'Shop' | 'Wishlist' | 'Orders' | 'Profile' | 'Product' | 'Cart' | 'Checkout' | 'Confirmation'
type Order = { id: string; date: Date; items: { product: Product; quantity: number }[]; total: number; method: string; payment: string; address: string }
const tabs = [{ name: 'Home', icon: 'home' }, { name: 'Shop', icon: 'bag' }, { name: 'Wishlist', icon: 'heart' }, { name: 'Orders', icon: 'orders' }, { name: 'Profile', icon: 'user' }] as const
const money = (price: number) => `RM ${price.toFixed(2)}`
const wrap = 'mx-auto w-full max-w-[1168px] px-5 sm:px-8'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-cana px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep'
const quiet = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold text-deep hover:bg-cloud'
const iconButton = 'inline-grid size-11 shrink-0 place-items-center rounded-full hover:bg-cloud text-deep'
const panel = 'rounded-2xl border border-[#dedbd2] bg-[#fffcf6] p-5 sm:p-7'
const field = 'min-h-12 w-full rounded-lg border border-[#b9c2c3] bg-white px-3 py-2 text-sm'
const eyebrow = 'text-sm font-bold tracking-[.15em] text-deep uppercase'

function Photo({ image, alt, className = '' }: { image: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`grid place-items-center bg-cloud text-cana ${className}`}><Bloom size={44} /></div> : <img src={`/images/${image}.webp`} alt={alt} onError={() => setFailed(true)} className={className} />
}
function Title({ eyebrow: label, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <div className="mb-6">{label && <p className={eyebrow}>{label}</p>}<h1 id="page-title" tabIndex={-1} className="mt-2 font-serif text-[2.6rem] leading-[1.03] tracking-[-.045em] outline-none sm:text-6xl">{title}</h1>{children && <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base">{children}</p>}</div>
}
function Empty({ icon, title, children, action }: { icon: IconName; title: string; children: ReactNode; action: () => void }) {
  return <div className={`${panel} grid justify-items-center gap-3 py-12 text-center`}><span className="grid size-14 place-items-center rounded-full bg-cloud text-deep"><Icon name={icon} /></span><h2 className="font-serif text-3xl">{title}</h2><p className="max-w-sm text-sm">{children}</p><button className={`${primary} mt-2`} onClick={action}>Browse the shop <Icon name="arrow" size={18} /></button></div>
}
function Stepper({ quantity, onChange, label, min = 0 }: { quantity: number; onChange: (n: number) => void; label: string; min?: number }) {
  return <div className="inline-flex shrink-0 items-center rounded-lg border border-[#c6cdcc] bg-[#fffcf6]"><button type="button" className={`${iconButton} disabled:opacity-40`} disabled={quantity <= min} onClick={() => onChange(quantity - 1)} aria-label={`Decrease ${label}`}><Icon name="minus" size={16} /></button><span className="min-w-6 text-center text-sm tabular-nums">{quantity}</span><button type="button" className={`${iconButton} disabled:opacity-40`} disabled={quantity >= 99} onClick={() => onChange(quantity + 1)} aria-label={`Increase ${label}`}><Icon name="plus" size={16} /></button></div>
}
function ProductCard({ product, saved, onSave, onOpen }: { product: Product; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return <article className="relative overflow-hidden rounded-xl border border-[#e3ddd1] bg-[#fffcf6]">
    <button className="group block h-full w-full text-left focus-visible:outline-offset-[-3px]" onClick={onOpen}>
      <div className="relative aspect-[1.32] overflow-hidden bg-cloud"><Photo image={product.id} alt="" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.035]" />{product.badge && <span className={`absolute left-2 top-2 max-w-[calc(100%-52px)] rounded-full px-2.5 py-1 text-[12px] font-bold leading-tight ${product.id === 'gift' ? 'bg-cloud text-deep' : 'bg-[#dfe7d8] text-[#344332]'} sm:left-3 sm:top-3`}>{product.badge}</span>}</div>
      <div className="px-3 py-3 sm:px-4"><p className="text-sm text-deep">{product.category}</p><h3 className="mt-0.5 font-serif text-lg leading-tight sm:text-[22px]">{product.name}</h3><p className="mt-2 text-sm font-bold text-deep">{money(product.price)}</p></div>
    </button>
    <button className={`${iconButton} absolute right-1.5 top-1.5 bg-[#fffaf0] shadow-sm sm:right-2.5 sm:top-2.5`} aria-label={`${saved ? 'Remove from' : 'Save to'} wishlist: ${product.name}`} aria-pressed={saved} onClick={onSave}><Icon name="heart" size={19} filled={saved} /></button>
  </article>
}

export default function App() {
  const [view, setView] = useState<View>('Home')
  const [category, setCategory] = useState<Category>('All treats')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product>(products[0])
  const [productBack, setProductBack] = useState<View>('Shop')
  const [quantity, setQuantity] = useState(1)
  const [saved, setSaved] = useState<ProductId[]>([])
  const [cart, setCart] = useState<Partial<Record<ProductId, number>>>({})
  const [method, setMethod] = useState('Delivery')
  const [payment, setPayment] = useState('Card')
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', updates: false })
  const [orders, setOrders] = useState<Order[]>([])
  const [tracking, setTracking] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const items = products.flatMap(product => cart[product.id] ? [{ product, quantity: cart[product.id]! }] : [])
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0)
  const delivery = method === 'Delivery' && subtotal > 0 && subtotal < 100 ? 10 : 0
  const filtered = products.filter(product => (category === 'All treats' || product.category === category) && `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search.trim().toLowerCase()))
  const currentOrder = orders[0]
  const go = (screen: View) => {
    setNotice('')
    setView(screen)
    if (screen !== view) requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      document.getElementById('page-title')?.focus({ preventScroll: true })
    })
  }
  const shop = (name: Category = 'All treats') => { setCategory(name); setSearch(''); go('Shop') }
  const openProduct = (product: Product) => { setProductBack(view); setSelected(product); setQuantity(1); go('Product') }
  const toggleSave = (id: ProductId) => setSaved(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id])
  const updateCart = (id: ProductId, qty: number) => setCart(prev => ({ ...prev, [id]: qty }))
  const renderProducts = (list: readonly Product[]) => <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{list.map(product => <ProductCard key={product.id} product={product} saved={saved.includes(product.id)} onSave={() => toggleSave(product.id)} onOpen={() => openProduct(product)} />)}</div>
  const back = (label: string, screen: View) => <button onClick={() => go(screen)} className={`${quiet} -ml-3 mb-2`}><Icon name="back" size={18} />{label}</button>
  const totals = (checkout = false) => <dl className="grid gap-3 text-sm"><div className="flex justify-between gap-4"><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div><div className="flex justify-between gap-4"><dt>{checkout && method === 'Collection' ? 'Collection' : 'Delivery'}</dt><dd>{checkout ? delivery ? money(delivery) : 'Free' : 'Calculated at checkout'}</dd></div><div className="flex justify-between gap-4 border-t border-[#dedbd2] pt-3 text-base font-bold"><dt>{checkout ? 'Total' : 'Estimated total'}</dt><dd>{money(subtotal + (checkout ? delivery : 0))}</dd></div></dl>
  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!count) return
    const data = new FormData(event.currentTarget)
    setProfile(prev => ({ ...prev, name: String(data.get('name')), email: String(data.get('email')), phone: String(data.get('phone')) }))
    setOrders(prev => [{ id: `CANA-${1001 + prev.length}`, date: new Date(), items, total: subtotal + delivery, method, payment, address: String(data.get('address') ?? '') }, ...prev])
    setCart({})
    go('Confirmation')
  }
  return <div className="flex min-h-dvh flex-col bg-rice">
    <header className="flex flex-col bg-[#fbf8f1] pt-[max(2.75rem,env(safe-area-inset-top))] sm:pt-[max(1rem,env(safe-area-inset-top))]">
      <div className={`${wrap} grid h-[68px] grid-cols-[1fr_auto_1fr] items-center sm:h-[74px]`}>
        <div className="hidden items-center gap-1.5 text-sm font-medium text-deep sm:flex"><Icon name="pin" size={17} /> Kuala Lumpur, MY</div>
        <button onClick={() => go('Home')} aria-label="Cana home" className="col-start-2 flex min-h-11 items-center justify-center gap-2.5 rounded-md px-1 text-cana"><Photo image="cana-mark-cookie" alt="" className="h-10 w-7 object-contain sm:h-11 sm:w-8" /><span className="font-serif text-[29px] font-semibold leading-none tracking-[.07em] sm:text-[34px]">CANA</span></button>
        <button className={`${iconButton} relative col-start-3 justify-self-end border border-[#d7dedc] bg-cloud`} onClick={() => go('Cart')} aria-label={`Cart, ${count} items`}><Icon name="bag" size={20} />{count > 0 && <span className="absolute -top-1 -right-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-cana px-1 text-xs font-bold text-white">{count}</span>}</button>
      </div>
      <div className="bg-cana px-3 py-2 text-center text-sm font-medium text-white sm:order-first"><span className="inline-flex items-center gap-2"><Icon name="truck" size={17} /> Free local delivery on orders RM 100+</span></div>
    </header>
    <main className={`${wrap} flex-1 pt-5 pb-3 sm:pt-7`}>
      {view === 'Home' && <>
        <section className="relative isolate flex min-h-[420px] flex-col justify-start overflow-hidden rounded-2xl bg-[#f1e8d5] sm:min-h-[350px] sm:justify-center lg:min-h-[365px]">
          <Photo image="hero" alt="" className="absolute inset-x-0 bottom-0 -z-20 h-[58%] w-full object-cover object-[88%_center] sm:inset-0 sm:size-full sm:object-center" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#f1e8d5_0%,#f1e8d5_43%,transparent_62%)] sm:bg-[linear-gradient(90deg,#f1e8d5_8%,#f1e8d5e8_36%,transparent_67%)]" />
          <div className="px-5 pt-6 sm:w-[60%] sm:px-10 sm:py-8 lg:px-13">
            <p className={`${eyebrow} flex items-center gap-2 text-[12px] sm:text-sm`}><Bloom size={17} /> Malaysian artisan bakehouse</p>
            <h1 id="page-title" tabIndex={-1} className="mt-3 font-serif text-[clamp(2.1rem,9vw,3.1rem)] leading-[.99] tracking-[-.055em] outline-none sm:text-[clamp(3rem,5.1vw,4.5rem)]">A little sweetness,<br /><em className="font-normal text-deep">made with meaning.</em></h1>
            <p className="mt-3 max-w-[330px] text-sm leading-relaxed sm:mt-4 sm:text-base">Small-batch bakes, Japanese tea and thoughtful gifts from Kuala Lumpur.</p>
            <button className={`${primary} mt-4 sm:mt-6`} onClick={() => shop()}>Shop the bakehouse <Icon name="arrow" size={18} /></button>
          </div>
        </section>
        <section aria-label="Shop by category" className="mt-5 grid grid-cols-3 gap-2 sm:mt-6 sm:grid-cols-5 sm:gap-3">
          {categories.map(({ name, icon }, index) => <button key={name} onClick={() => shop(name)} className={`flex min-h-[64px] items-center justify-center gap-1.5 rounded-xl border border-[#dce4e2] px-1 py-2 text-sm font-semibold text-deep hover:border-cana sm:min-h-[68px] sm:gap-3 sm:px-3 ${index === 0 ? 'bg-cloud' : 'bg-[#fbf9f3]'}`}><Icon name={icon} size={20} /><span>{name}</span></button>)}
        </section>
        <section className="mt-7 sm:mt-8">
          <div className="mb-4 flex items-end justify-between gap-2"><div><p className={eyebrow}>From the bakehouse</p><h2 className="mt-1 font-serif text-[2.15rem] leading-none tracking-[-.045em] sm:text-[2.8rem]">Bestsellers</h2></div><button onClick={() => shop()} className={quiet}>View all <Icon name="arrow" size={17} /></button></div>
          {renderProducts(products.slice(0, 4))}
        </section>
        <section className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-cloud p-5 text-deep sm:mt-8 sm:p-7">
          <div className="flex items-center gap-4"><span className="hidden sm:block"><Bloom size={34} /></span><div><h2 className="font-serif text-2xl">A little something to give</h2><p className="mt-1 text-sm">Six signature cookies, wrapped by hand in Cana Blue.</p></div></div>
          <button className={primary} onClick={() => shop('Gift boxes')}>Shop gift boxes <Icon name="arrow" size={18} /></button>
        </section>
      </>}
      {view === 'Shop' && <>
        <Title eyebrow="The bakehouse" title="Shop">Discover our small-batch bakes, Japanese teas and gifts.</Title>
        <label className="relative block max-w-lg"><span className="sr-only">Search products</span><span className="pointer-events-none absolute top-3.5 left-3 text-deep"><Icon name="search" size={20} /></span><input className={`${field} pl-11`} type="search" placeholder="Search cookies, cakes, matcha..." value={search} onChange={event => setSearch(event.target.value)} /></label>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Product categories">{categories.map(({ name }) => <button key={name} aria-pressed={category === name} className={`min-h-11 rounded-full border border-cana px-4 text-sm font-semibold ${category === name ? 'bg-cana text-white' : 'text-deep hover:bg-cloud'}`} onClick={() => setCategory(name)}>{name}</button>)}</div>
        <p className="mt-5 mb-3 text-sm text-deep" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'treat' : 'treats'}</p>
        {filtered.length ? renderProducts(filtered) : <div className={panel}><p>No treats match your search.</p><button className={quiet} onClick={() => shop()}>Clear search and filters</button></div>}
      </>}
      {view === 'Product' && <>
        {back(productBack, productBack)}
        <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
          <Photo key={selected.id} image={selected.id} alt={selected.name} className="aspect-[1.15] w-full rounded-2xl object-cover" />
          <div><Title eyebrow={selected.category} title={selected.name}>{selected.description}</Title>
            <p className="mb-5 text-lg font-bold text-deep">{money(selected.price)} <span className="text-sm font-normal"> / {selected.unit}</span></p>
            <div className="flex flex-wrap items-center gap-2"><Stepper quantity={quantity} onChange={setQuantity} label={selected.name} min={1} /><button className={`${iconButton} border border-[#c6cdcc]`} aria-label={`${saved.includes(selected.id) ? 'Remove from' : 'Save to'} wishlist: ${selected.name}`} aria-pressed={saved.includes(selected.id)} onClick={() => toggleSave(selected.id)}><Icon name="heart" filled={saved.includes(selected.id)} /></button></div>
            <button className={`${primary} mt-4 w-full sm:w-auto`} onClick={() => { setCart(prev => ({ ...prev, [selected.id]: Math.min(99, (prev[selected.id] ?? 0) + quantity) })); go('Cart') }}><Icon name="bag" size={18} /> Add to cart · {money(selected.price * quantity)}</button>
          </div>
        </div>
      </>}
      {view === 'Wishlist' && <><Title eyebrow="Your favourites" title="Wishlist">Save something sweet for later.</Title>{saved.length ? renderProducts(products.filter(product => saved.includes(product.id))) : <Empty icon="heart" title="No favourites yet" action={() => shop()}>Tap the heart on any treat to save it here.</Empty>}</>}
      {view === 'Cart' && <>{back('Keep shopping', 'Shop')}<Title title="Your cart">{count ? `${count} ${count === 1 ? 'treat' : 'treats'} in your bag.` : undefined}</Title>
        {count ? <div className="grid gap-4 lg:grid-cols-[1.7fr_1fr] lg:items-start"><div className="grid gap-3">{items.map(({ product, quantity }) => <article key={product.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dedbd2] bg-[#fffcf6] p-3 sm:p-4"><div className="flex items-center gap-3"><Photo image={product.id} alt="" className="size-16 rounded-lg object-cover" /><div><h2 className="font-serif text-lg leading-tight">{product.name}</h2><p className="mt-1 text-sm text-deep">{money(product.price)} each</p></div></div><div className="ml-auto flex items-center gap-3"><Stepper quantity={quantity} label={product.name} onChange={qty => updateCart(product.id, qty)} /><strong className="text-sm">{money(product.price * quantity)}</strong></div></article>)}</div>
          <aside className={panel}><h2 className="mb-4 font-serif text-2xl">Order summary</h2>{totals()}<button className={`${primary} mt-5 w-full`} onClick={() => go('Checkout')}>Continue to checkout <Icon name="arrow" size={18} /></button></aside></div> : <Empty icon="bag" title="Your cart is empty" action={() => shop()}>Find a treat for yourself or pick something to share.</Empty>}
      </>}
      {view === 'Checkout' && <>{back('Back to cart', 'Cart')}<Title title="Checkout">This is a demo checkout. No payment will be collected.</Title>
        {count ? <form onSubmit={placeOrder} className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]"><div className="grid gap-4">
          <section className={panel}><h2 className="mb-4 font-serif text-2xl">Contact details</h2><div className="grid gap-3 sm:grid-cols-2">{([{ name: 'name', label: 'Full name', auto: 'name', type: 'text' }, { name: 'email', label: 'Email address', auto: 'email', type: 'email' }, { name: 'phone', label: 'Phone number', auto: 'tel', type: 'tel' }] as const).map(({ name, label, auto, type }) => <label key={name} className="grid gap-1 text-sm font-medium">{label}<input className={field} name={name} type={type} autoComplete={auto} defaultValue={profile[name]} required /></label>)}</div></section>
          <fieldset className={panel}><legend className="sr-only">Delivery or collection</legend><h2 className="mb-3 font-serif text-2xl">Delivery or collection</h2><div className="flex flex-wrap gap-2">{['Delivery', 'Collection'].map(value => <label key={value} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#b9c2c3] px-3 text-sm"><input type="radio" name="fulfilment" checked={method === value} onChange={() => setMethod(value)} />{value}</label>)}</div>{method === 'Delivery' ? <label className="mt-3 grid gap-1 text-sm font-medium">Delivery address<input name="address" className={field} autoComplete="street-address" placeholder="Street, city and postcode" required /></label> : <p className="mt-3 text-sm">Demo collection: Cana &amp; Co. bakehouse, Kuala Lumpur.</p>}</fieldset>
          <fieldset className={panel}><legend className="sr-only">Payment</legend><h2 className="mb-3 font-serif text-2xl">Payment</h2><div className="flex flex-wrap gap-2">{['Card', 'FPX online banking'].map(value => <label key={value} className="flex min-h-11 items-center gap-2 rounded-lg border border-[#b9c2c3] px-3 text-sm"><input type="radio" name="payment" checked={payment === value} onChange={() => setPayment(value)} />{value}</label>)}</div><p className="mt-3 text-sm">Your selection is simulated. Do not enter payment details.</p></fieldset>
        </div><aside className={panel}><h2 className="mb-4 font-serif text-2xl">Order summary</h2><ul className="mb-4 grid gap-2 border-b border-[#dedbd2] pb-4 text-sm">{items.map(({ product, quantity }) => <li className="flex justify-between gap-3" key={product.id}><span>{quantity} × {product.name}</span><span className="shrink-0">{money(product.price * quantity)}</span></li>)}</ul>{totals(true)}<button type="submit" className={`${primary} mt-5 w-full`}>Place demo order <Icon name="arrow" size={18} /></button></aside></form> : <Empty icon="bag" title="Your cart is empty" action={() => shop()}>Add a treat to continue to checkout.</Empty>}
      </>}
      {view === 'Confirmation' && currentOrder && <section className={`${panel} mx-auto max-w-lg text-center`}><div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-cloud text-deep"><Icon name="check" size={30} /></div><Title eyebrow="Order confirmation" title="Thank you!">Your demo order {currentOrder.id} has been placed. No payment was taken.</Title><div className="mb-5 rounded-lg bg-cloud p-3 text-sm text-deep"><p className="font-semibold">{currentOrder.method} · {money(currentOrder.total)}</p>{currentOrder.address && <p className="mt-1 wrap-anywhere">{currentOrder.address}</p>}</div><button className={primary} onClick={() => go('Orders')}>View your order <Icon name="arrow" size={18} /></button><button className={`${quiet} mt-2 w-full`} onClick={() => shop()}>Continue shopping</button></section>}
      {view === 'Orders' && <><Title eyebrow="The bakehouse" title="Your orders">Review and track orders placed in this session.</Title>{orders.length ? <div className="grid max-w-2xl gap-3">{orders.map(order => <article className={panel} key={order.id}><div className="flex flex-wrap items-start justify-between gap-2"><div><h2 className="font-serif text-2xl">{order.id}</h2><p className="mt-1 text-sm">{order.date.toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })} · {order.method}</p></div><span className="rounded-full bg-cloud px-3 py-1 text-sm font-semibold text-deep">Order placed</span></div><ul className="my-3 grid gap-1 text-sm">{order.items.map(({ product, quantity }) => <li key={product.id}>{quantity} × {product.name}</li>)}</ul><p className="text-sm font-bold">{money(order.total)}</p><button className={`${quiet} -ml-3 mt-2`} aria-expanded={tracking === order.id} aria-controls={`track-${order.id}`} onClick={() => setTracking(tracking === order.id ? null : order.id)}>{tracking === order.id ? 'Hide tracking' : 'Track order'} <Icon name="arrow" size={16} /></button><div id={`track-${order.id}`} hidden={tracking !== order.id} className="mt-2 rounded-lg bg-cloud p-4 text-sm"><p className="font-bold">✓ Order received</p><p className="mt-1">Next: {order.method === 'Delivery' ? 'Preparing for delivery' : 'Preparing for collection'}. Tracking is simulated; no items will be prepared or dispatched.</p><p className="mt-1">Demo payment: {order.payment}</p></div></article>)}</div> : <Empty icon="orders" title="No orders yet" action={() => shop()}>Orders you place during this session will appear here.</Empty>}</>}
      {view === 'Profile' && <><Title eyebrow="Make yourself at home" title="Profile">Your details and preferences are kept for this session only.</Title><form className={`${panel} grid max-w-xl gap-3`} onSubmit={event => { event.preventDefault(); const data = new FormData(event.currentTarget); setProfile({ name: String(data.get('name')), email: String(data.get('email')), phone: String(data.get('phone')), updates: data.has('updates') }); setNotice('Profile saved for this session.') }}><h2 className="font-serif text-2xl">Personal details</h2>{([{ name: 'name', label: 'Full name', type: 'text' }, { name: 'email', label: 'Email address', type: 'email' }, { name: 'phone', label: 'Phone number', type: 'tel' }] as const).map(({ name, label, type }) => <label key={name} className="grid gap-1 text-sm font-medium">{label}<input className={field} name={name} type={type} defaultValue={profile[name]} /></label>)}<label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" name="updates" defaultChecked={profile.updates} /> I’m interested in bakehouse updates (demo)</label><div className="flex flex-wrap items-center gap-3"><button className={primary} type="submit">Save details</button><p role="status" className="text-sm text-deep">{notice}</p></div></form></>}
    </main>
    <nav aria-label="Main navigation" className="sticky bottom-0 z-20 bg-[#fbf8f1] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-[670px] grid-cols-5 px-1 py-1.5 sm:px-4">
        {tabs.map(({ name, icon }) => {
          const active = name === view || (view === 'Product' && name === (productBack === 'Home' ? 'Shop' : productBack)) || (['Cart', 'Checkout'].includes(view) && name === 'Shop') || (view === 'Confirmation' && name === 'Orders')
          return <button key={name} aria-current={active ? 'page' : undefined} className={`group flex min-h-[55px] flex-col items-center justify-center gap-0.5 rounded-lg text-sm leading-tight text-deep hover:bg-cloud ${active ? 'font-bold' : 'font-medium'}`} onClick={() => { if (name === 'Shop') shop(); else go(name) }}><span className={`grid h-7 w-12 place-items-center rounded-full ${active ? 'bg-cana text-white' : ''}`}><Icon name={icon} size={18} /></span>{name}</button>
        })}
      </div>
    </nav>
  </div>
}
