import { useEffect, useMemo, useState } from 'preact/hooks';
import { THEMES, type Lang } from '../data/taxonomy';
import { mergeSaved, initList, parseIds, useList } from '../lib/list-store';
import DishList, { type DishData } from './DishList';
import MyList from './MyList';
import PlaceCards, { type PlaceData, type Strings } from './PlaceList';

type View = 'places' | 'map' | 'food' | 'list';

interface Props {
  lang: Lang;
  city: string;
  map: { center: [number, number]; focusCentre?: boolean };
  places: PlaceData[];
  dishes: DishData[];
  t: Strings;
}

function viewFromHash(hasFood: boolean): View {
  const h = typeof location === 'undefined' ? '' : location.hash.replace('#', '');
  return h === 'list' ? 'list' : h === 'map' ? 'map' : h === 'food' && hasFood ? 'food' : 'places';
}

export default function App({ lang, city, map, places, dishes, t }: Props) {
  initList(city, places.map((p) => p.id)); // idempotent; must run before the list loads
  const list = useList();
  const [view, setViewState] = useState<View>('places');
  const [theme, setTheme] = useState<string | null>(null);
  // Ids from a received share link (#shared=a,b,c), awaiting the visitor's choice.
  const [incoming, setIncoming] = useState<string[]>([]);
  // Leaflet (and its CSS) load only when the map is first opened.
  const [MapComp, setMapComp] = useState<any>(null);
  useEffect(() => {
    if (view === 'map' && !MapComp) import('./MapView').then((m) => setMapComp(() => m.default));
  }, [view, MapComp]);

  useEffect(() => {
    const m = location.hash.match(/^#shared=(.*)$/);
    if (m) setIncoming(parseIds(decodeURIComponent(m[1])));
  }, []);

  const clearShared = () => {
    setIncoming([]);
    history.replaceState(null, '', location.pathname + location.search);
  };

  useEffect(() => {
    const onHash = () => setViewState(viewFromHash(dishes.length > 0));
    onHash();
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  const setView = (v: View) => {
    setViewState(v);
    history.replaceState(null, '', v === 'places' ? location.pathname + location.search : `#${v}`);
  };

  const themes = useMemo(
    () => Object.entries(THEMES).filter(([k]) => places.some((p) => p.themes.includes(k as keyof typeof THEMES))),
    [places],
  );

  const shown = useMemo(
    () => places.filter((p) => !theme || p.themes.includes(theme as keyof typeof THEMES)),
    [places, theme],
  );

  // Jump to a place's card: switch to Places, clear the theme filter if it hides the card.
  const goTo = (id: string) => {
    const target = places.find((p) => p.id === id);
    if (target && theme && !target.themes.includes(theme as keyof typeof THEMES)) setTheme(null);
    if (view !== 'places') setView('places');
    setTimeout(() => {
      const el = document.getElementById(`place-${id}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el?.focus({ preventScroll: true });
    }, 80);
  };

  const views: [View, string][] = [
    ['places', t.viewPlaces],
    ['map', t.viewMap],
    ...(dishes.length ? [['food', t.viewFood] as [View, string]] : []),
    ['list', `${t.viewList}${list.saved.length ? ` (${list.saved.length})` : ''}`],
  ];

  return (
    <>
      <div class="seg views" role="group" aria-label={t.viewLabel}>
        {views.map(([v, label]) => (
          <button type="button" class={view === v ? 'on' : ''} aria-pressed={view === v} onClick={() => setView(v)}>
            {label}
          </button>
        ))}
      </div>

      {incoming.length > 0 && (
        <section class="wel" role="status">
          <p><strong>{incoming.length === 1 ? t.sharedOne : t.sharedBanner.replace('{n}', String(incoming.length))}</strong></p>
          <button type="button" onClick={() => { mergeSaved(incoming); clearShared(); setView('list'); }}>{t.addAll}</button>{' '}
          <button type="button" class="btn save" onClick={clearShared}>{t.ignore}</button>
        </section>
      )}

      {(view === 'places' || view === 'map') && (
        <>
          <div class="filters">
            <div class="fgroup">
              <h2>{t.theme}</h2>
              <div class="chips">
                {themes.map(([k, v]) => (
                  <button type="button" class="chip" aria-pressed={theme === k} onClick={() => setTheme(theme === k ? null : k)}>
                    {v[lang]}
                  </button>
                ))}
              </div>
            </div>
            {theme && <button type="button" class="linkbtn" onClick={() => setTheme(null)}>{t.clear}</button>}
          </div>
          <p class="count" aria-live="polite">{shown.length} {shown.length === 1 ? t.one : t.many}</p>
          {view === 'places' && <PlaceCards places={shown} lang={lang} t={t} list={list} goTo={goTo} />}
          {view === 'map' && MapComp && <MapComp center={map.center} focusCentre={!!map.focusCentre && !theme} places={shown} t={t} list={list} goTo={goTo} />}
        </>
      )}

      {view === 'food' && <DishList dishes={dishes} t={t} />}
      {view === 'list' && <MyList places={places} t={t} list={list} goTo={goTo} />}
    </>
  );
}
