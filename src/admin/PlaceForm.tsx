import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import type { Cafe, Fun, Studio } from '@/data/types';
import { problemsOf } from '@/data/validate';
import { CafeFields } from './CafeFields';
import type { Change, Kind, Place } from './catalogues';
import { Check, ConfirmButton, Input } from './fields';
import { FunFields } from './FunFields';
import { hostLabel, newPlace, slugify, tidy } from './place';
import { PointField } from './PointField';
import { StudioFields } from './StudioFields';

const hints: Record<string, string> = {
  slug: 'Только латинские буквы, цифры и дефис.',
  name: 'Впишите название.',
  address: 'Для точки на карте нужен адрес.',
  point: 'Точка должна быть в Будапеште, с широтой и долготой.',
  checked: 'Укажите дату.',
  website: 'Ссылка должна начинаться с https://',
  phone: 'Похоже на ошибку в номере.',
  sources: 'Каждая ссылка должна начинаться с https://',
  price: 'Целое число больше нуля.',
  cost: 'Целое число больше нуля.',
  activities: 'Отметьте хотя бы одно.',
  minAge: 'Целое число больше нуля.',
  hours: 'Заполните на всех трёх языках или оставьте пустым.',
  town: 'Город пишут, только если район «Неизвестен».',
  minHours: 'Число больше нуля.',
  short: 'Заполните на всех трёх языках.',
  details: 'Заполните на всех трёх языках или оставьте пустым.',
  petsNote: 'Заполните на всех трёх языках или оставьте пустым.',
  beans: 'Заполните на всех трёх языках или оставьте пустым.',
  laptop: 'Заполните на всех трёх языках или оставьте пустым.',
  note: 'Заполните на всех трёх языках или оставьте пустым.',
  rates: 'Нужны название зала на трёх языках и обе цены. Одна из дневных цен должна совпадать с основной.',
};
const titles = { studio: 'Новая фотостудия', cafe: 'Новая кофейня', fun: 'Новое развлечение' };
const localDate = () => new Intl.DateTimeFormat('sv-SE').format(new Date());

type Props = {
  kind: Kind;
  before?: Place;
  taken: string[];
  saving: boolean;
  problem: string;
  onSave: (change: Change) => void;
  onClose: () => void;
};
export function PlaceForm({ kind, before, taken, saving, problem, onSave, onClose }: Props) {
  const initial = useMemo(() => before ?? newPlace(kind, localDate()), [before, kind]);
  const [place, setPlace] = useState<Place>(initial);
  const [ownSlug, setOwnSlug] = useState(false);
  const [checking, setChecking] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const result = tidy(place);
  const errors: Record<string, string | undefined> = {};
  if (checking) {
    for (const p of problemsOf(result)) errors[p.field] = hints[p.field] ?? p.message;
    if (!before && taken.includes(result.slug)) errors.slug = 'Такое место уже есть. Измените адрес страницы.';
  }
  const wrong = Object.keys(errors).length;
  const dirty = JSON.stringify(place) !== JSON.stringify(initial);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // The place always keeps the shape of its kind, so a partial change never mixes two kinds
  const change = (part: Partial<Studio> | Partial<Cafe> | Partial<Fun>) =>
    setPlace((p) => ({ ...p, ...part }) as Place);
  const rename = (name: string) => change({ name, ...(!before && !ownSlug && { slug: slugify(name) }) });
  const setSource = (index: number, part: Partial<Place['sources'][number]>) =>
    change({ sources: place.sources.map((s, i) => (i === index ? { ...s, ...part } : s)) });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (problemsOf(result).length > 0 || (!before && taken.includes(result.slug))) {
      setChecking(true);
      requestAnimationFrame(() => {
        const bad = form.current?.querySelector<HTMLElement>('[aria-invalid="true"], p.bad');
        bad?.scrollIntoView({ block: 'center' });
        bad?.focus({ preventScroll: true });
      });
      return;
    }
    onSave({ kind, before, after: result });
  };

  return (
    <form ref={form} className="editor" noValidate onSubmit={submit}>
      <h1>{before ? before.name : titles[kind]}</h1>
      <section>
        <h2>Основное</h2>
        <div className="cols">
          <Input label="Название" error={errors.name} value={place.name} onChange={rename} />
          <Input
            label="Адрес страницы на сайте"
            hint={before ? 'Не меняется, чтобы старые ссылки работали.' : 'Подставляется из названия.'}
            error={errors.slug}
            value={place.slug}
            readOnly={Boolean(before)}
            onChange={(slug) => {
              setOwnSlug(slug !== '');
              change({ slug });
            }}
          />
          <Input
            label="Сайт"
            type="url"
            placeholder="https://"
            error={errors.website}
            value={place.website ?? ''}
            onChange={(v) => change({ website: v || null })}
          />
          <Input
            label="Телефон"
            type="tel"
            placeholder="+36"
            error={errors.phone}
            value={place.phone ?? ''}
            onChange={(phone) => change({ phone })}
          />
        </div>
      </section>
      <PointField kind={kind} place={place} errors={errors} onChange={change} />
      {'price' in place ? (
        <StudioFields studio={place} errors={errors} onChange={change} />
      ) : 'activities' in place ? (
        <FunFields fun={place} errors={errors} onChange={change} />
      ) : (
        <CafeFields cafe={place} errors={errors} onChange={change} />
      )}
      <section>
        <h2>Откуда данные</h2>
        {errors.sources && <p className="bad">{errors.sources}</p>}
        {place.sources.map((s, i) => (
          <div key={i} className="cols source">
            <Input
              label={`Ссылка ${i + 1}`}
              type="url"
              value={s.url}
              placeholder="https://"
              onChange={(url) => setSource(i, { url })}
            />
            <Input
              label="Как подписать"
              value={s.label}
              placeholder={hostLabel(s.url)}
              onChange={(label) => setSource(i, { label })}
            />
            <button
              type="button"
              className="btn"
              onClick={() => change({ sources: place.sources.filter((_, n) => n !== i) })}
            >
              Убрать ссылку {i + 1}
            </button>
          </div>
        ))}
        <div className="line">
          {place.website && !place.sources.some((s) => s.url === place.website) && (
            <button
              type="button"
              className="btn"
              onClick={() =>
                change({
                  sources: [...place.sources, { url: place.website ?? '', label: hostLabel(place.website ?? '') }],
                })
              }
            >
              Добавить сайт места
            </button>
          )}
          <button
            type="button"
            className="btn"
            onClick={() => change({ sources: [...place.sources, { url: '', label: '' }] })}
          >
            Добавить другую ссылку
          </button>
        </div>
        <div className="cols">
          <Input
            label="Когда проверили данные"
            type="date"
            error={errors.checked}
            value={place.checked}
            onChange={(checked) => change({ checked })}
          />
        </div>
        <Check label="Были там лично" checked={place.visited} onChange={(visited) => change({ visited })} />
      </section>
      <div className="bar">
        <button className="btn dark" disabled={saving || !dirty}>
          {saving ? 'Сохраняю…' : 'Сохранить'}
        </button>
        <ConfirmButton question="Выйти без сохранения?" needed={dirty} disabled={saving} onConfirm={onClose}>
          К списку
        </ConfirmButton>
        {before && (
          <ConfirmButton question="Удалить место?" disabled={saving} onConfirm={() => onSave({ kind, before })}>
            Удалить
          </ConfirmButton>
        )}
        <p role="alert" className="bad">
          {problem || (wrong > 0 && 'Проверьте поля, отмеченные красным.')}
        </p>
      </div>
    </form>
  );
}
