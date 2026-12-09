# Курсовая работа. Вариант 3 — база данных студентов

## Структура данных

Запись содержит ФИО, пол, национальность, рост, вес, дату рождения, телефон, индекс, страну, область, район, город, улицу, дом, квартиру, вуз, курс, группу, средний балл и специальность. Для идентификации используется уникальный id. Дата хранится в формате YYYY-MM-DD. Данные сохраняются в localStorage.

## Алгоритмы

### Загрузка массива
```mermaid
flowchart TD
 A([Начало]) --> B[Прочитать localStorage] --> C{Данные корректны?}
 C -- Да --> D[Получить массив записей]
 C -- Нет --> E[Сообщить об ошибке и создать пустой массив]
 D --> F([Конец])
 E --> F
```

### Формирование и дополнение массива
```mermaid
flowchart TD
 A([Начало]) --> B[Ввести данные студента] --> C{Обязательные поля и диапазоны корректны?}
 C -- Нет --> B
 C -- Да --> D[Создать объект с уникальным id] --> E[Добавить в массив] --> F[Сохранить массив] --> G[Очистить форму] --> H([Конец])
```
Первоначальное формирование и последующее дополнение выполняются многократным заполнением формы по решению пользователя.

### Просмотр и поиск
```mermaid
flowchart TD
 A([Начало]) --> B[Выбрать поле и ввести запрос] --> C[Перебрать записи] --> D{Значение поля содержит запрос?}
 D -- Да --> E[Добавить запись в результат]
 D -- Нет --> F{Есть следующая запись?}
 E --> F
 F -- Да --> C
 F -- Нет --> G[Вывести найденные записи] --> H([Конец])
```
Пустой запрос показывает все записи. Поиск не зависит от регистра и допускает совпадение части значения. Все поля доступны при раскрытии записи.

### Упорядочение
```mermaid
flowchart TD
 A([Начало]) --> B[Выбрать свойство и направление] --> C[Скопировать найденные записи] --> D[Сравнить значения выбранного свойства] --> E[Отсортировать копию] --> F[Вывести результат] --> G([Конец])
```
Числовые значения сравниваются как числа, строки — с учётом русского языка. Исходный массив не переставляется.

### Удаление
```mermaid
flowchart TD
 A([Начало]) --> B[Отметить записи] --> C[Нажать удалить] --> D[Исключить выбранные id из массива] --> E[Сохранить массив] --> F[Обновить список] --> G([Конец])
```

## Результат и проверка

На странице отображаются форма ввода, список записей, поиск по выбранному свойству и сортировка. Можно раскрыть все поля записи и удалить выбранные записи. Состояние сохраняется в браузере; при ошибке хранения выводится сообщение. Сборка и проверка типов выполнены командой `npm.cmd run build`. Проверка интерактивного сценария в браузере не выполнялась.

## Код приложения

Основная логика и интерфейс находятся в src/components/TaskTracker.vue.

```vue
<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'

type Student = { id: string; surname: string; name: string; patronymic: string; sex: string; nationality: string; height: number | ''; weight: number | ''; birthDate: string; phone: string; postalCode: string; country: string; region: string; district: string; city: string; street: string; house: string; apartment: string; university: string; course: number | ''; group: string; average: number | ''; speciality: string }
type Field = { key: Exclude<keyof Student, 'id'>; label: string; type?: string; required?: boolean; min?: number; max?: number; step?: string }
const groups: { title: string; fields: Field[] }[] = [
 { title: 'Личные данные', fields: [{ key: 'surname', label: 'Фамилия', required: true }, { key: 'name', label: 'Имя', required: true }, { key: 'patronymic', label: 'Отчество' }, { key: 'sex', label: 'Пол' }, { key: 'nationality', label: 'Национальность' }, { key: 'height', label: 'Рост, см', type: 'number', min: 1, max: 300 }, { key: 'weight', label: 'Вес, кг', type: 'number', min: 1, max: 500, step: '0.1' }, { key: 'birthDate', label: 'Дата рождения', type: 'date' }, { key: 'phone', label: 'Телефон', type: 'tel' }] },
 { title: 'Домашний адрес', fields: [{ key: 'postalCode', label: 'Почтовый индекс' }, { key: 'country', label: 'Страна' }, { key: 'region', label: 'Область' }, { key: 'district', label: 'Район' }, { key: 'city', label: 'Город' }, { key: 'street', label: 'Улица' }, { key: 'house', label: 'Дом' }, { key: 'apartment', label: 'Квартира' }] },
 { title: 'Обучение', fields: [{ key: 'university', label: 'ВУЗ', required: true }, { key: 'course', label: 'Курс', type: 'number', min: 1, max: 10, required: true }, { key: 'group', label: 'Группа', required: true }, { key: 'average', label: 'Средний балл', type: 'number', min: 0, max: 5, step: '0.01', required: true }, { key: 'speciality', label: 'Специальность', required: true }] },
]
const fields = groups.flatMap(group => group.fields)
function emptyStudent(): Student { return { id: '', surname: '', name: '', patronymic: '', sex: '', nationality: '', height: '', weight: '', birthDate: '', phone: '', postalCode: '', country: '', region: '', district: '', city: '', street: '', house: '', apartment: '', university: '', course: '', group: '', average: '', speciality: '' } }
const form = reactive(emptyStudent())
const storageKey = 'student-database-v1'
const storageError = ref('')
function loadStudents(): Student[] { try { const data: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (!Array.isArray(data)) throw new Error(); return data.filter((item): item is Student => typeof item === 'object' && item !== null && typeof item.id === 'string') } catch { storageError.value = 'Не удалось прочитать сохранённые данные. Проверьте хранилище браузера.'; return [] } }
const students = ref<Student[]>(loadStudents())
watch(students, value => { try { localStorage.setItem(storageKey, JSON.stringify(value)); storageError.value = '' } catch { storageError.value = 'Не удалось сохранить данные в браузере.' } }, { deep: true })
const query = ref('')
const searchField = ref<keyof Student>('surname')
const sortField = ref<keyof Student>('surname')
const descending = ref(false)
const selected = ref<string[]>([])
const expanded = ref<string[]>([])
const filtered = computed(() => { const q = query.value.trim().toLocaleLowerCase('ru'); return students.value.filter(student => String(student[searchField.value] ?? '').toLocaleLowerCase('ru').includes(q)).slice().sort((a, b) => { const x = a[sortField.value]; const y = b[sortField.value]; const result = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'ru', { numeric: true, sensitivity: 'base' }); return descending.value ? -result : result }) })
function addStudent() { if (!form.surname.trim() || !form.name.trim() || !form.university.trim() || !form.group.trim() || !form.speciality.trim() || form.course === '' || form.average === '') return; students.value.push({ ...form, id: crypto.randomUUID() }); Object.assign(form, emptyStudent()) }
function removeSelected() { const ids = new Set(selected.value); students.value = students.value.filter(student => !ids.has(student.id)); selected.value = []; expanded.value = expanded.value.filter(id => !ids.has(id)) }
function toggleDetails(id: string) { expanded.value = expanded.value.includes(id) ? expanded.value.filter(value => value !== id) : [...expanded.value, id] }
</script>

<template>
 <main class="tracker">
  <header class="header"><div><p class="eyebrow">БАЗА ДАННЫХ · ВАРИАНТ 03</p><h1>Студенты</h1><p class="muted">Добавляйте записи, находите и упорядочивайте данные.</p></div><div class="count"><strong>{{ students.length }}</strong><span>записей</span></div></header>
  <p v-if="storageError" class="error" role="alert">{{ storageError }}</p>
  <details class="panel form-panel"><summary>Добавить студента <span>＋</span></summary>
   <form @submit.prevent="addStudent"><fieldset v-for="section in groups" :key="section.title"><legend>{{ section.title }}</legend><div class="fields"><label v-for="field in section.fields" :key="field.key">{{ field.label }}<span v-if="field.required"> *</span><input v-model="form[field.key]" :type="field.type || 'text'" :required="field.required" :min="field.min" :max="field.max" :step="field.step" /></label></div></fieldset><button type="submit" class="primary">Добавить запись</button></form>
  </details>
  <section class="panel list"><div class="list-heading"><div><h2>Все студенты</h2><p class="muted">Найдено: {{ filtered.length }}</p></div><button v-if="selected.length" class="delete" type="button" @click="removeSelected">Удалить выбранные ({{ selected.length }})</button></div>
   <div class="toolbar"><label>Поиск по <select v-model="searchField"><option v-for="field in fields" :key="field.key" :value="field.key">{{ field.label }}</option></select></label><label class="search">Значение<input v-model="query" placeholder="Введите значение" /></label><label>Сортировка <select v-model="sortField"><option v-for="field in fields" :key="field.key" :value="field.key">{{ field.label }}</option></select></label><button type="button" class="sort" @click="descending = !descending" :aria-label="descending ? 'По убыванию' : 'По возрастанию'">{{ descending ? '↓' : '↑' }}</button></div>
   <p v-if="!filtered.length" class="empty">{{ students.length ? 'Записей по запросу не найдено.' : 'Записей пока нет. Добавьте первого студента.' }}</p>
   <article v-for="student in filtered" :key="student.id" class="student"><div class="student-row"><label class="select-student"><input v-model="selected" type="checkbox" :value="student.id" :aria-label="`Выбрать ${student.surname} ${student.name}`" /></label><div class="student-info"><strong>{{ student.surname }} {{ student.name }} {{ student.patronymic }}</strong><p>{{ student.university }} · {{ student.course }} курс · {{ student.group }}</p></div><button type="button" class="details-button" :aria-expanded="expanded.includes(student.id)" @click="toggleDetails(student.id)">{{ expanded.includes(student.id) ? 'Скрыть' : 'Подробнее' }}</button></div><div v-if="expanded.includes(student.id)" class="details"><div v-for="section in groups" :key="section.title"><h3>{{ section.title }}</h3><dl><template v-for="field in section.fields" :key="field.key"><div><dt>{{ field.label }}</dt><dd>{{ student[field.key] === '' ? '—' : student[field.key] }}</dd></div></template></dl></div></div></article>
  </section>
 </main>
</template>

<style scoped>
.tracker { width: min(100%, 1050px); margin: 0 auto; padding: clamp(20px, 4vw, 40px); color: #f5f5f7; background: rgba(27,27,35,.68); backdrop-filter: blur(24px) saturate(130%); box-shadow: inset 0 1px rgba(255,255,255,.12), 0 20px 60px #0004; border-radius: 20px; }
.header, .list-heading, .student-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; } h1 { font-size: clamp(2rem,4vw,3rem); margin: 4px 0; letter-spacing: -.04em; } h2 { font-size: 1.15rem; margin: 0; } .eyebrow { font-size: .7rem; letter-spacing: .14em; color: #a89be4; font-weight: 700; } .muted { color: #a9a7b3; margin: 5px 0 0; font-size: .9rem; } .count { display: grid; text-align: center; color: #aaa5bd; font-size: .75rem; } .count strong { color: #eeeafa; font-size: 1.6rem; } .panel { margin-top: 20px; padding: 22px; background: #ffffff09; border-radius: 16px; box-shadow: inset 0 1px #ffffff12; } summary { cursor: pointer; font-weight: 600; list-style: none; display: flex; justify-content: space-between; } summary::-webkit-details-marker { display:none; } summary span { color: #a899ff; font-size: 1.3rem; } fieldset { border: 0; padding: 0; margin: 24px 0; } legend { color: #c1b6ee; font-weight: 600; margin-bottom: 12px; } .fields { display: grid; grid-template-columns: repeat(auto-fit,minmax(170px,1fr)); gap: 12px; } label { display: grid; gap: 6px; color: #aba8b7; font-size: .78rem; } input, select { width: 100%; min-width: 0; padding: 10px 12px; color: #f5f5f7; background: #ffffff10; border: 0; border-radius: 8px; color-scheme: dark; } input:focus-visible, select:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid #8c79ff; outline-offset: 2px; } button { cursor: pointer; border: 0; border-radius: 8px; color: #eee; } .primary { padding: 10px 16px; background: #51448b; } .primary:hover { background: #6655a7; } .toolbar { display: flex; align-items: end; gap: 10px; margin: 20px 0; flex-wrap: wrap; } .toolbar label { flex: 1 1 150px; } .toolbar .search { flex: 2 1 180px; } .sort, .details-button, .delete { padding: 10px 12px; background: #ffffff12; } .delete { color: #ffb7bd; } .empty { color: #aaa7b6; padding: 25px 0; text-align: center; } .student { margin-top: 10px; padding: 16px; background: linear-gradient(110deg,#ffffff0f,#5341c226); border-radius: 12px; box-shadow: inset 0 1px #ffffff17; } .select-student { display: block; } .select-student input { width: 18px; height: 18px; accent-color: #8c79ff; } .student-info { flex: 1; min-width: 0; overflow-wrap: anywhere; } .student-info p { margin: 4px 0 0; color: #aaa7b6; font-size: .85rem; } .details { display: grid; grid-template-columns: repeat(auto-fit,minmax(200px,1fr)); gap: 20px; padding-top: 20px; } .details h3 { color: #c1b6ee; font-size: .85rem; } dl { margin: 8px 0 0; } dl div { margin: 8px 0; } dt { color: #9693a2; font-size: .75rem; } dd { margin: 2px 0 0; overflow-wrap: anywhere; font-size: .9rem; } .error { color: #ffb7bd; } @media(max-width: 520px) { .tracker { padding: 18px; } .panel { padding: 16px; } .student-row { flex-wrap: wrap; } .details-button { margin-left: 34px; } }
</style>

```

Для запуска: npm install, затем npm run dev.
