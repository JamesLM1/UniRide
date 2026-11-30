'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect,useRef} from 'react';
import {Menu,X,ArrowUpRight,Download,Languages,ArrowRight,BookOpen,Calculator,MapPin} from 'lucide-react';
import {TikTokIcon,InstagramIcon,FacebookIcon,YouTubeIcon} from './social-icons';
const appDownloadURL = 'https://www.figma.com/proto/EHMJtEVMXvPWpxgxVKUQ2Z/Untitled?node-id=249-367&p=f&t=FwunkSMDp9paSSsK-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=249%3A367&show-proto-sidebar=1';
const appDownloadLabels = {es: 'Descargar app', en: 'Download app', pt: 'Baixar app'} as const;
// Cuentas de UniRide compartidas por el equipo.
const socialPlatforms=[
 {name:'TikTok',Icon:TikTokIcon,href:'https://www.tiktok.com/@uniride0'},
 {name:'Instagram',Icon:InstagramIcon,href:'https://www.instagram.com/uniride0?psln=MWdseDg0OHlzNHEycA=='},
 {name:'Facebook',Icon:FacebookIcon,href:'https://www.facebook.com/share/18eqK8NVUN/'},
 {name:'YouTube',Icon:YouTubeIcon,href:'https://www.youtube.com/@UniRideOficial'}
] as const;
import {Brand} from './brand';

export function Navigation(){
 const pathname=usePathname();const[open,setOpen]=useState(false);const[languageOpen,setLanguageOpen]=useState(false);const[scrolled,setScrolled]=useState(false);const[progress,setProgress]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);const menuButton=useRef<HTMLButtonElement>(null);const language=useRef<HTMLDivElement>(null);
 const locale=pathname==='/en'?'en':pathname==='/pt'?'pt':'es';
 const text=locale==='en'?{nav:['Home','Blog','Webinar','Free Test','Plans'],close:'Close menu',menu:'Open menu'}:locale==='pt'?{nav:['Início','Blog','Webinar','Teste gratuito','Planos'],close:'Fechar menu',menu:'Abrir menu'}:{nav:['Inicio','Blog','Webinar','Test gratuito','Planes'],close:'Cerrar menú',menu:'Abrir menú'};
 const home=locale==='es'?'/':'/'+locale;
 const links=[home,'/blog','/webinar','/test-movilidad','/planes'];
 const active=(href:string)=>href==='/'||href==='/en'||href==='/pt'?pathname===href:pathname===href||pathname.startsWith(href+'/');
 useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;setScrolled(scrollY>24);setProgress(max>0?scrollY/max:0);};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update);},[pathname]);
 useEffect(()=>{setOpen(false);setLanguageOpen(false);},[pathname]);
 useEffect(()=>{const close=(e:PointerEvent)=>{if(language.current&&!language.current.contains(e.target as Node))setLanguageOpen(false);};const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setLanguageOpen(false);};document.addEventListener('pointerdown',close);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',key);};},[]);
 useEffect(()=>{const el=dialog.current;if(!el)return;if(open&&!el.open){el.showModal();const before=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=before;if(el.open)el.close();menuButton.current?.focus();};}if(!open&&el.open)el.close();},[open]);
 if(pathname.startsWith('/app')||pathname==='/demo')return null;
 return <>
  <header className={'hybrid-header '+(scrolled?'is-scrolled':'')}><div className="hybrid-shell"><Brand mark={false}/>
   <nav className="hybrid-nav" aria-label="Navegación principal">{links.map((href,i)=><Link key={href} href={href} aria-current={active(href)?'page':undefined}>{text.nav[i]}</Link>)}</nav>
   <div className="hybrid-actions"><div className="hybrid-socials" aria-label="Redes sociales de UniRide">{socialPlatforms.map(({name,Icon,href})=><a key={name} href={href} title={name} aria-label={name} target="_blank" rel="noopener noreferrer"><Icon size={20}/></a>)}</div><div className="hybrid-language" ref={language}><button className="hybrid-icon" aria-label="Elegir idioma" aria-expanded={languageOpen} aria-controls="idiomas-uniride" onClick={()=>setLanguageOpen(!languageOpen)}><Languages size={17}/><small>{locale.toUpperCase()}</small></button>{languageOpen&&<nav id="idiomas-uniride" className="hybrid-language-panel" aria-label="Idiomas"><Link href="/" hrefLang="es" onClick={()=>setLanguageOpen(false)} aria-current={locale==='es'?'page':undefined}>Español <span>ES</span></Link><Link href="/pt" hrefLang="pt" onClick={()=>setLanguageOpen(false)} aria-current={locale==='pt'?'page':undefined}>Português <span>PT</span></Link><Link href="/en" hrefLang="en" onClick={()=>setLanguageOpen(false)} aria-current={locale==='en'?'page':undefined}>English <span>EN</span></Link></nav>}</div>
    <a href={appDownloadURL} target="_blank" rel="noopener noreferrer" className="hybrid-test" onClick={()=>setLanguageOpen(false)}>{appDownloadLabels[locale]}<Download size={15} aria-hidden="true"/></a>
    <button ref={menuButton} className={'hybrid-menu-toggle '+(open?'is-open':'')} aria-label={open?text.close:text.menu} aria-expanded={open} aria-controls="mobile-menu-uniride" onClick={()=>setOpen(!open)}><span/><span/></button>
   </div><div className="hybrid-progress" style={{transform:'scaleX('+progress+')'}}/>
  </div></header>
  <dialog ref={dialog} id="mobile-menu-uniride" className="hybrid-mobile-menu" aria-label="Menú de UniRide" onCancel={e=>{e.preventDefault();setOpen(false);}} onClick={e=>{if(e.target===e.currentTarget)setOpen(false);}} onClose={()=>setOpen(false)}>
   <div className="hybrid-mobile-top"><Brand mark={false}/><button className="hybrid-icon" onClick={()=>setOpen(false)} aria-label="Cerrar menú"><X size={20}/></button></div>
   <nav aria-label="Navegación móvil">{links.map((href,i)=><Link key={href} href={href} aria-current={active(href)?'page':undefined} onClick={()=>setOpen(false)}>{text.nav[i]}<ArrowRight size={18}/></Link>)}</nav>
   <div className="hybrid-mobile-socials" aria-label="Redes sociales de UniRide"><span>Redes sociales</span><div>{socialPlatforms.map(({name,Icon,href})=><a key={name} href={href} title={name} aria-label={name} target="_blank" rel="noopener noreferrer"><Icon size={22}/></a>)}</div><small>Síguenos en nuestras redes</small></div>
   <div className="hybrid-mobile-resources"><Link href="/guia" onClick={()=>setOpen(false)}><BookOpen size={17}/>Guía del plan B</Link><Link href="/calculadora" onClick={()=>setOpen(false)}><Calculator size={17}/>Calculadora</Link><Link href="/explorar" onClick={()=>setOpen(false)}><MapPin size={17}/>Explorar campus</Link><Link href="/descargas" onClick={()=>setOpen(false)}><Download size={17}/>Descargas</Link></div>
   <div className="hybrid-mobile-languages"><Link href="/" onClick={()=>setOpen(false)}>ES</Link><Link href="/pt" onClick={()=>setOpen(false)}>PT</Link><Link href="/en" onClick={()=>setOpen(false)}>EN</Link><small>Conectamos tu ruta.</small></div>
  </dialog>
 </>;
}

export function Footer(){const path=usePathname();if(path.startsWith('/app')||path==='/demo')return null;if(path==='/test-movilidad')return <footer className="site-footer replica-footer"><div className="container footer-bottom"><Link href="/">Volver a Inicio</Link><Link href="/privacidad">Privacidad y condiciones</Link></div></footer>;return <footer className="site-footer replica-footer"><div className="container footer-top"><div><Brand light/><p>Conectamos tu ruta,<br/>compartimos el viaje.</p><small>Proyecto académico de movilidad universitaria.<br/>No es un operador comercial de transporte.</small><Link href="/entrega" className="footer-lab-link">Material del laboratorio <ArrowUpRight size={13}/></Link></div><div><strong>Producto</strong><Link href="/#funcionalidades">Funcionalidades</Link><Link href="/#como-funciona">Cómo funciona</Link><Link href="/planes">Planes Premium</Link><Link href="/#casos-de-uso">Casos de uso</Link><Link href="/#preguntas-frecuentes">Preguntas frecuentes</Link></div><div><strong>El equipo</strong><Link href="/nosotros">Nosotros</Link><Link href="/blog">Blog</Link><Link href="/contacto">Contacto</Link><Link href="/descargas">Descargas</Link><Link href="/test-movilidad">Ver de qué trata el test</Link><a href="https://uniride-movilidad-universitaria.blogspot.com/" target="_blank" rel="noopener noreferrer">Blogger original <ArrowUpRight size={13}/></a></div></div><div className="container footer-solutions"><strong>Soluciones</strong>{[['/funciones/buscar-rutas','Rutas universitarias'],['/funciones/publicar-rutas','Comparte tu ruta'],['/funciones/solicitudes','Solicitudes y plazas'],['/explorar','Explorador y mapa'],['/calculadora','Calculadora de gastos'],['/guia','Plan B universitario'],['/funciones/confirmaciones','Confirmaciones del viaje']].map(([href,text])=><Link href={href} key={href}>{text}</Link>)}</div><div className="container footer-bottom"><span>© {new Date().getFullYear()} UniRide · James, Oscar, Alex, Samir, Jhon y Jairo · Lima, Perú</span><div className="footer-languages"><Link href="/">Español</Link><Link href="/pt">Português</Link><Link href="/en">English</Link></div><Link href="/privacidad">Privacidad y condiciones</Link></div></footer>}
