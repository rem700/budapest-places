import { useState } from 'react';
import type { Cafe } from '@/data/types';
import { toggle } from '@/lib/filters';
import { Check, Input, TextInput, YesNo } from './fields';
import { emptyText, ownRoastText } from './place';

const methods = ['espresso', 'filter', 'V60', 'batch brew', 'cold brew', 'AeroPress', 'Chemex', 'pour-over', 'syphon'];

type Props = {
  cafe: Cafe;
  errors: Record<string, string | undefined>;
  onChange: (change: Partial<Cafe>) => void;
};
export function CafeFields({ cafe, errors, onChange }: Props) {
  // The text is kept as typed: "filter coffee" must not turn into the ready-made "filter" halfway
  const [known, setKnown] = useState(() => cafe.brew.filter((b) => methods.includes(b)));
  const [other, setOther] = useState(() => cafe.brew.filter((b) => !methods.includes(b)).join(', '));
  const changeBrew = (nextKnown: string[], nextOther: string) => {
    setKnown(nextKnown);
    setOther(nextOther);
    onChange({ brew: [...nextKnown, ...(nextOther ? nextOther.split(',') : [])] });
  };
  return (
    <>
      <section>
        <h2>Кофе</h2>
        <Check
          label="Своя обжарка"
          checked={cafe.ownRoast}
          onChange={(ownRoast) => onChange({ ownRoast, ...(ownRoast && !cafe.beans && { beans: ownRoastText }) })}
        />
        <TextInput
          label="Чьё зерно"
          hint="Название обжарки. Если неизвестно, оставьте пустым."
          error={errors.beans}
          value={cafe.beans ?? emptyText()}
          onChange={(beans) => onChange({ beans })}
        />
        <fieldset className="checks">
          <legend>Как заваривают</legend>
          {methods.map((m) => (
            <Check key={m} label={m} checked={known.includes(m)} onChange={() => changeBrew(toggle(known, m), other)} />
          ))}
        </fieldset>
        <Input
          label="Другие способы"
          hint="Через запятую, по-английски."
          error={errors.brew}
          value={other}
          onChange={(v) => changeBrew(known, v)}
        />
      </section>
      <section>
        <h2>Условия</h2>
        <div className="cols">
          <YesNo label="Wi-Fi" value={cafe.wifi} onChange={(wifi) => onChange({ wifi })} />
          <YesNo label="Можно с собакой" value={cafe.dogs} onChange={(dogs) => onChange({ dogs })} />
          <YesNo label="Терраса" value={cafe.terrace} onChange={(terrace) => onChange({ terrace })} />
        </div>
      </section>
      <details open={Boolean(errors.laptop || errors.note)}>
        <summary>Ноутбук и заметка</summary>
        <TextInput
          label="Можно ли с ноутбуком"
          hint="Например: не за всеми столами. Если неизвестно, оставьте пустым."
          error={errors.laptop}
          value={cafe.laptop ?? emptyText()}
          onChange={(laptop) => onChange({ laptop })}
        />
        <TextInput
          label="Заметка"
          hint="Необязательно. Видна в списке, когда об условиях ничего не известно."
          error={errors.note}
          value={cafe.note ?? emptyText()}
          onChange={(note) => onChange({ note })}
        />
      </details>
    </>
  );
}
