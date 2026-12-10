import { getTranslations } from 'next-intl/server';

/**
 * Decide, antes del primer pintado, si la intro "FC" se muestra. Escribe el estado en
 * `<html data-intro>`: "play" (se muestra), "out" (sale hacia arriba), "done" (terminó o se saltó) o "skip" (ya se vio en esta
 * sesión o hay movimiento reducido). Sin JavaScript no hay atributo: ni intro ni apariciones.
 * La intro no recibe clics; una tecla, un toque o la rueda la cierran antes de tiempo.
 */
const SCRIPT = `(function(){var d=document.documentElement,seen=null;
try{seen=sessionStorage.getItem('fc-intro')}catch(e){}
if(seen||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','skip');return}
d.setAttribute('data-intro','play');try{sessionStorage.setItem('fc-intro','1')}catch(e){}
function go(v){var s=d.getAttribute('data-intro');if(s==='done'||s===v)return;d.setAttribute('data-intro',v);if(s==='play')document.dispatchEvent(new Event('fc:introdone'))}
function end(){go('done')}
document.addEventListener('animationstart',function(e){if(e.animationName==='intro-out')go('out')});
document.addEventListener('animationend',function(e){if(e.animationName==='intro-out')end()});
['keydown','pointerdown','wheel','touchstart'].forEach(function(t){addEventListener(t,end,{once:true,passive:true})});
setTimeout(end,4500)})();`;

/** Script en línea (la CSP permite 'unsafe-inline' para los scripts de Next). */
export function IntroScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

/** Pantalla negra con "FC" y los roles que cambian (DESIGN.md 11.2). Decorativa. */
export async function Intro() {
  const t = await getTranslations('Layout.intro');
  const roles = t('roles').split('|');

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-fc">
        <span>F</span>
        <span>C</span>
      </div>
      <div className="intro-line" />
      <div className="intro-roles">
        <div className="intro-roles-track">
          {roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
