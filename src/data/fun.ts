import data from './fun.json';
import type { Fun } from './types';

export const fun = data as readonly unknown[] as readonly Fun[];
