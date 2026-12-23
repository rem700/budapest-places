'use client';
import { Failure } from '@/components/Failure';

export default function AdminError() {
  return (
    <Failure
      title="Страница не загрузилась"
      text="Возможно, пропала связь или сайт только что обновился. Несохранённые изменения придётся ввести заново."
      action="Обновить страницу"
    />
  );
}
