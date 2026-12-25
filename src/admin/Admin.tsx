'use client';
import { useEffect, useRef, useState } from 'react';
import { ConflictError, type Change, type Kind, loadPlaces, type Place, type Places, saveChange } from './catalogues';
import { BrokenFileError, GitHubError } from './github';
import { PlaceForm } from './PlaceForm';
import { SignIn } from './SignIn';
import { forgetToken, savedToken, saveToken } from './token';

const kinds = [
  ['studio', 'Фотостудии'],
  ['cafe', 'Кофейни'],
  ['fun', 'Развлечения'],
] as const satisfies [Kind, string][];
const addLabels = { studio: 'Добавить фотостудию', cafe: 'Добавить кофейню', fun: 'Добавить развлечение' };

function explain(error: unknown) {
  if (error instanceof ConflictError)
    return 'Это место уже изменили в другом окне или на GitHub. Ничего не сохранено. Обновите страницу и повторите.';
  if (error instanceof BrokenFileError)
    return `Файл ${error.path} на GitHub испорчен, прочитать места нельзя. Верните его прошлую версию на GitHub.`;
  if (error instanceof GitHubError) {
    if (error.status === 401) return 'GitHub не принял ключ. Возможно, он истёк или скопирован не полностью.';
    if (error.status === 403 || error.status === 404)
      return 'У ключа нет доступа. Проверьте, что выбран нужный репозиторий и у «Contents» стоит «Read and write».';
    return `GitHub ответил ошибкой ${error.status}. Ничего не сохранено, попробуйте ещё раз.`;
  }
  return 'Нет связи с GitHub. Проверьте интернет и попробуйте ещё раз.';
}
function missing(p: Place) {
  const noPrice = ('price' in p && !p.price) || ('cost' in p && !p.cost);
  const gaps = [p.lat === null && 'нет точки', noPrice && 'нет цены', !p.website && 'нет сайта'];
  return gaps.filter(Boolean).join(', ');
}

type Editing = { kind: Kind; before?: Place };

/** `autoDeploy` tells whether GitHub publishes every change by itself. */
export default function Admin({ autoDeploy }: { autoDeploy: boolean }) {
  const [token, setToken] = useState(savedToken);
  const [places, setPlaces] = useState<Places | null>(null);
  const [kind, setKind] = useState<Kind>('studio');
  const [editing, setEditing] = useState<Editing | null>(null);
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const [problem, setProblem] = useState('');
  const [saved, setSaved] = useState<{ text: string; url: string } | null>(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    loadPlaces(token).then(
      (loaded) => !cancelled && setPlaces(loaded),
      (error: unknown) => {
        if (cancelled) return;
        setProblem(explain(error));
        // Only a refused key has to be entered again. A lost connection or a GitHub outage is no reason for that
        if (error instanceof GitHubError && error.status < 500) {
          forgetToken();
          setToken('');
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [token]);

  const open = (next: Editing | null) => {
    setEditing(next);
    setProblem('');
    setSaved(null);
    window.scrollTo(0, 0);
  };
  const signOut = () => {
    forgetToken();
    setToken('');
    setPlaces(null);
    open(null);
  };
  const save = async (change: Change) => {
    // The disabled button appears a moment after the click, so a second click is caught here
    if (busy.current) return;
    busy.current = true;
    setSaving(true);
    setProblem('');
    try {
      const { places: list, commitUrl } = await saveChange(token, change);
      setPlaces((old) => old && { ...old, [change.kind]: list });
      open(null);
      const action = !change.before ? 'добавлено' : change.after ? 'сохранено' : 'удалено';
      setSaved({ text: `«${(change.after ?? change.before)?.name}»: ${action}.`, url: commitUrl });
    } catch (error) {
      setProblem(explain(error));
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  if (!token)
    return (
      <SignIn
        problem={problem}
        onToken={(value, remember) => {
          saveToken(value, remember);
          setProblem('');
          setToken(value);
        }}
      />
    );
  if (!places)
    return (
      <>
        <p role="status">{problem || 'Загружаю места…'}</p>
        {problem && (
          <div className="line retry">
            <button className="btn dark" onClick={() => window.location.reload()}>
              Попробовать ещё раз
            </button>
            <button className="btn" onClick={signOut}>
              Выйти
            </button>
          </div>
        )}
      </>
    );
  if (editing)
    return (
      <PlaceForm
        kind={editing.kind}
        before={editing.before}
        taken={places[editing.kind].map((p) => p.slug)}
        saving={saving}
        problem={problem}
        onSave={(change) => void save(change)}
        onClose={() => open(null)}
      />
    );
  const list = [...places[kind]].sort((a, b) => a.name.localeCompare(b.name, 'hu'));
  return (
    <>
      <div className="row">
        <h1>Места</h1>
        <button className="btn" onClick={signOut}>
          Выйти
        </button>
      </div>
      <div role="status">
        {saved && (
          <p className="saved">
            <b>{saved.text}</b>{' '}
            {autoDeploy
              ? 'На сайте изменение появится через несколько минут.'
              : 'На сайте изменение появится после следующей выкладки.'}{' '}
            <a href={saved.url} target="_blank" rel="noopener">
              Посмотреть на GitHub
            </a>
          </p>
        )}
      </div>
      <div className="filters">
        {kinds.map(([key, label]) => (
          <button key={key} className="chip" aria-pressed={kind === key} onClick={() => setKind(key)}>
            {label}: {places[key].length}
          </button>
        ))}
        <button className="btn blue" onClick={() => open({ kind })}>
          {addLabels[kind]}
        </button>
      </div>
      <ul className="places">
        {list.map((p) => (
          <li key={p.slug}>
            <button onClick={() => open({ kind, before: p })}>
              <b>{p.name}</b>
              <span>
                {[p.town ?? (p.district && `${p.district}. ker.`), p.address].filter(Boolean).join(', ') ||
                  'Без адреса'}
              </span>
              <small>{missing(p)}</small>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
