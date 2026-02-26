import { findFsRoot } from '../model/findFsRoot';

export const CACHE_KEY = 'fs_data_cache';
export const CACHE_TIME = 15 * 60 * 1000; // 15 минут в миллисекундах

export async function fetchFileSystemData() {
  const cachedData = localStorage.getItem(CACHE_KEY);
  
  if (cachedData) {
    try {
      const { data, timestamp } = JSON.parse(cachedData);
      // Проверяем, не истекли ли 15 минут
      if (Date.now() - timestamp < CACHE_TIME) {
        return data; 
      }
    } catch (e) {
      console.error('Ошибка при чтении кэша', e);
    }
  }

  // Если кэша нет или он устарел, делаем запрос
  const res = await fetch('/fs.json');
  if (!res.ok) throw new Error('Ошибка загрузки данных');
  
  const json = await res.json();
  const actualData = findFsRoot(json);

  // Сохраняем свежие данные в кэш
  localStorage.setItem(
    CACHE_KEY, 
    JSON.stringify({ data: actualData, timestamp: Date.now() })
  );

  return actualData;
}
