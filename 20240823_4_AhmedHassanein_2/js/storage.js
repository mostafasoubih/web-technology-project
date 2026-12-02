const KEY_PREFIX = 'jobSearch_';

const TABLE = {
  USERS: 'users',
  JOBS: 'jobs',
  APPLICATIONS: 'applications'
};

function getAll(table) {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + table);
    if (raw == null) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveAll(table, records) {
  localStorage.setItem(KEY_PREFIX + table, JSON.stringify(records));
}

function getNextId(table) {
  const key = KEY_PREFIX + table + '_nextId';
  const current = parseInt(localStorage.getItem(key), 10) || 1;
  localStorage.setItem(key, current + 1);
  return current;
}

function getById(table, id) {
  return getAll(table).find(record => record.id === Number(id)) || null;
}

function insert(table, record) {
  const records = getAll(table);
  const newRecord = { ...record, id: getNextId(table) };
  records.push(newRecord);
  saveAll(table, records);
  return newRecord;
}

function update(table, id, changes) {
  const records = getAll(table);
  const index = records.findIndex(record => record.id === Number(id));
  if (index === -1) return null;
  records[index] = { ...records[index], ...changes, id: records[index].id };
  saveAll(table, records);
  return records[index];
}

function remove(table, id) {
  const records = getAll(table);
  const remaining = records.filter(record => record.id !== Number(id));
  saveAll(table, remaining);
  return records.length !== remaining.length;
}

function find(table, predicate) {
  return getAll(table).filter(predicate);
}
