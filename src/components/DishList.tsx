import type { PlaceData, Strings } from './PlaceList';

export interface DishData {
  id: string;
  name: string;
  kind: 'savoury' | 'sweet';
  diet: string;
  text: string;
  good: string[];
  photo?: PlaceData['photo'];
}

export default function DishList({ dishes, t }: { dishes: DishData[]; t: Strings }) {
  return (
    <section>
      <h2 class="lh">{t.foodH}</h2>
      <p>{t.foodB}</p>
      {(['savoury', 'sweet'] as const).map((kind) => (
        <>
          <h3 class="lh">{t[kind]}</h3>
          <div class="grid">
            {dishes.filter((d) => d.kind === kind).map((d) => (
              <article class="card" key={d.id}>
                {d.photo && <img src={d.photo.src} alt="" loading="lazy" />}
                <h4 lang="it">{d.name}</h4>
                <p class="badges"><span class="badge">{d.diet}</span></p>
                <p>{d.text}</p>
                <ul class="good">{d.good.map((g) => <li>{g}</li>)}</ul>
                {d.photo && (
                  <p class="credit">{t.photoBy}: <a href={d.photo.sourceUrl}>{d.photo.author}</a>, {d.photo.license}</p>
                )}
              </article>
            ))}
          </div>
        </>
      ))}
    </section>
  );
}
