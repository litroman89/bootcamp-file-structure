export const findFsRoot = (data) => {
    // Если это не объект, мы зашли в тупик
    if (typeof data !== 'object' || data === null) return null;

    // Если у текущего объекта есть 'type', значит это уже файл или папка
    if (data.type === 'folder' || data.type === 'file') {
        return data;
    }

    // Если в объекте только один ключ, пробуем провалиться глубже
    const values = Object.values(data);
    if (values.length === 1) {
        return findFsRoot(values[0]);
    }

    // Если ключей много и мы не нашли 'type', 
    // возможно, это объект-контейнер, где лежат папки
    // Проверим, есть ли хоть у одного ребенка поле 'type'
    if (values.some(child => child && typeof child === 'object' && child.type)) {
        return data;
    }

    return data; // Возвращаем как есть, если ничего не подошло
};