import type { Activity, CostUnit, Fun } from '@/data/types';
import { activities } from '@/data/validate';
import { toggle } from '@/lib/filters';
import { Check, NumberInput, Select, TextInput, YesNo } from './fields';
import { emptyText } from './place';

const activityNames: Record<Activity, string> = {
  arcade: 'Игровые автоматы',
  rage: 'Рейдж-рум',
  archery: 'Стрельба из лука',
  axes: 'Метание топоров',
  knives: 'Метание ножей',
  darts: 'Дартс',
};
const units: [CostUnit, string][] = [
  ['visit', 'За вход'],
  ['person', 'С человека'],
  ['personHour', 'С человека в час'],
  ['hour', 'В час'],
  ['laneHour', 'Дорожка в час'],
  ['package', 'За пакет на компанию'],
  ['token', 'За жетон'],
];
type Props = {
  fun: Fun;
  errors: Record<string, string | undefined>;
  onChange: (change: Partial<Fun>) => void;
};
export function FunFields({ fun, errors, onChange }: Props) {
  const { cost } = fun;
  return (
    <>
      <section>
        <h2>Чем заняться</h2>
        {errors.activities && <p className="bad">{errors.activities}</p>}
        <fieldset className="checks">
          <legend>Что здесь есть</legend>
          {activities.map((a) => (
            <Check
              key={a}
              label={activityNames[a]}
              checked={fun.activities.includes(a)}
              onChange={() => onChange({ activities: toggle(fun.activities, a) as Activity[] })}
            />
          ))}
        </fieldset>
        <TextInput
          label="Коротко о месте"
          hint="Одно-два предложения. Видны в списке."
          error={errors.short}
          value={fun.short}
          onChange={(short) => onChange({ short })}
        />
      </section>
      <section>
        <h2>Цена и условия</h2>
        <div className="cols">
          <NumberInput
            label="Цена, Ft"
            hint="Итоговая, с налогом. Пусто, если неизвестна."
            error={errors.cost}
            value={cost?.amount ?? null}
            onChange={(amount) =>
              onChange({ cost: amount === null ? null : { per: 'person', from: false, ...cost, amount } })
            }
          />
          <Select
            label="За что"
            disabled={!cost}
            value={cost?.per ?? 'person'}
            options={units}
            onChange={(per) => cost && onChange({ cost: { ...cost, per } })}
          />
          <NumberInput
            label="С какого возраста"
            error={errors.minAge}
            value={fun.minAge}
            onChange={(minAge) => onChange({ minAge })}
          />
          <YesNo label="Нужна запись" value={fun.booking} onChange={(booking) => onChange({ booking })} />
        </div>
        {cost && (
          <Check
            label="Это самая низкая цена, писать «от»"
            checked={cost.from}
            onChange={(from) => onChange({ cost: { ...cost, from } })}
          />
        )}
      </section>
      <details open={Boolean(errors.hours || errors.details)}>
        <summary>Часы работы и подробности</summary>
        <TextInput
          label="Часы работы"
          hint="Например: ср–пт 16–24. Если неизвестны, оставьте пустым."
          error={errors.hours}
          value={fun.hours ?? emptyText()}
          onChange={(hours) => onChange({ hours })}
        />
        <TextInput
          label="Подробности"
          hint="Остальные цены и важные условия. Необязательно."
          error={errors.details}
          value={fun.details ?? emptyText()}
          onChange={(details) => onChange({ details })}
        />
      </details>
    </>
  );
}
