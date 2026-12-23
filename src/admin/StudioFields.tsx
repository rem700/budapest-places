import type { Studio } from '@/data/types';
import { finalPrice, ft } from '@/lib/price';
import { NumberInput, Select, TextInput, YesNo } from './fields';
import { emptyText } from './place';

type Props = {
  studio: Studio;
  errors: Record<string, string | undefined>;
  onChange: (change: Partial<Studio>) => void;
};
export function StudioFields({ studio, errors, onChange }: Props) {
  const { price, rates = [] } = studio;
  const final = finalPrice(studio);
  const setRate = (index: number, change: Partial<(typeof rates)[number]>) =>
    onChange({ rates: rates.map((r, i) => (i === index ? { ...r, ...change } : r)) });

  return (
    <>
      <section>
        <h2>Цена</h2>
        <div className="cols">
          <NumberInput
            label="Цена, Ft"
            hint={final ? `На сайте будет ${ft(final, 'ru')}` : 'Самая низкая цена из прайса. Пусто, если неизвестна.'}
            error={errors.price}
            value={price?.amount ?? null}
            onChange={(amount) =>
              onChange({ price: amount === null ? null : { vat: 'unknown', per: 'hour', ...price, amount } })
            }
          />
          <Select
            label="НДС"
            disabled={!price}
            value={price?.vat ?? 'unknown'}
            options={[
              ['unknown', 'Студия не уточняет'],
              ['net', 'Цена без НДС, добавить 27%'],
              ['gross', 'Цена уже с НДС'],
            ]}
            onChange={(vat) => price && onChange({ price: { ...price, vat } })}
          />
          <Select
            label="За что"
            disabled={!price}
            value={price?.per ?? 'hour'}
            options={[
              ['hour', 'За час'],
              ['session30', 'За съёмку 30 минут'],
            ]}
            onChange={(per) => price && onChange({ price: { ...price, per } })}
          />
          <NumberInput
            label="Минимум часов"
            error={errors.minHours}
            value={studio.minHours}
            onChange={(minHours) => onChange({ minHours })}
          />
        </div>
      </section>
      <section>
        <h2>Условия</h2>
        <div className="cols">
          <YesNo label="Дневной свет" value={studio.daylight} onChange={(daylight) => onChange({ daylight })} />
          <YesNo label="Можно с животными" value={studio.pets} onChange={(pets) => onChange({ pets })} />
        </div>
        <TextInput
          label="Коротко о студии"
          hint="Одна-две фразы для списка."
          error={errors.short}
          value={studio.short}
          onChange={(short) => onChange({ short })}
        />
      </section>
      <details open={Boolean(errors.details || errors.petsNote || errors.rates)}>
        <summary>Подробности и цены по залам</summary>
        <TextInput
          label="Подробности"
          hint="Необязательно. Показываются на странице студии."
          error={errors.details}
          value={studio.details ?? emptyText()}
          onChange={(details) => onChange({ details })}
        />
        <TextInput
          label="Условия с животными"
          hint="Необязательно."
          error={errors.petsNote}
          value={studio.petsNote ?? emptyText()}
          onChange={(petsNote) => onChange({ petsNote })}
        />
        <h3>Цены по залам</h3>
        <p>Без НДС. Основная цена выше должна совпадать с одной из дневных.</p>
        {errors.rates && <p className="bad">{errors.rates}</p>}
        {rates.map((rate, i) => (
          <div key={i} className="group">
            <TextInput label={`Зал ${i + 1}`} value={rate.room} onChange={(room) => setRate(i, { room })} />
            <div className="cols">
              <NumberInput label="Днём, Ft" value={rate.day || null} onChange={(v) => setRate(i, { day: v ?? 0 })} />
              <NumberInput
                label="Вечером и в выходные, Ft"
                value={rate.off || null}
                onChange={(v) => setRate(i, { off: v ?? 0 })}
              />
            </div>
            <button type="button" className="btn" onClick={() => onChange({ rates: rates.filter((_, n) => n !== i) })}>
              Убрать зал {i + 1}
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn"
          onClick={() => onChange({ rates: [...rates, { room: emptyText(), day: 0, off: 0 }] })}
        >
          Добавить зал
        </button>
      </details>
    </>
  );
}
