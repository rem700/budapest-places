import { useState } from 'react';
import { site } from '@/lib/site';
import { Check, Input } from './fields';
import { newTokenUrl } from './github';

export function SignIn({ problem, onToken }: { problem: string; onToken: (token: string, remember: boolean) => void }) {
  const [token, setToken] = useState('');
  const [remember, setRemember] = useState(false);
  return (
    <form
      className="editor signin"
      onSubmit={(e) => {
        e.preventDefault();
        if (token.trim()) onToken(token.trim(), remember);
      }}
    >
      <h1>Вход</h1>
      <section>
        <p>Места хранятся на GitHub, поэтому для входа нужен ключ от репозитория.</p>
        <ol>
          <li>
            <a href={newTokenUrl} target="_blank" rel="noopener">
              Откройте страницу нового ключа на GitHub
            </a>
            . Почти всё там уже заполнено.
          </li>
          <li>
            В «Repository access» выберите «Only select repositories» и отметьте <b>{site.repo.name}</b>.
          </li>
          <li>В «Permissions» проверьте, что у «Contents» стоит «Read and write».</li>
          <li>Создайте ключ и вставьте его сюда. Он остаётся в этом браузере и уходит только на GitHub.</li>
        </ol>
        <Input label="Ключ GitHub" type="password" value={token} onChange={setToken} error={problem || undefined} />
        <Check label="Запомнить на этом компьютере" checked={remember} onChange={setRemember} />
        <div className="line">
          <button className="btn dark" disabled={!token.trim()}>
            Войти
          </button>
        </div>
      </section>
    </form>
  );
}
