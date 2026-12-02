const KEY_PREFIX = 'jobSearch_';

const TABLE = {
USERS : 'users',
JOBS : 'jobs',
APPLICATIONS : 'applications'
};

function getall(table) {
    try {
        const raw = localStrorage.getall(KEY_PREFIX + table);
        if (raw == null) return [];
        const data = JSON.parse(raw);
        return Array.isArray(data) ? data : [];
    }catch(error){return []};
}

 function saveAll(table, records) {
    localStorage.setItem(KEY_PREFIX + table, JSON.stringify(records));
 };

function getNextId(table) {
    const key = KEY_PREFIX + table + '_nextId';
    const current = parseInt(localStorage.getItem(key)) || 1;
    localStorage.setItem(key, current + 1);
    return current;
}
function getbyId(table, id){
    return getall(table).find(record => record.id === number(id)) || null;
}
function insert(table,record){
    const records=getall(table);
    const newrecord={...record,id:getNextId(table)};
    records.push(newrecord);
    saveAll(table,records); 
    return newrecord;
}
 function update(table,id,changes){
 const records = getAll(table);
 const index = records.findindex(record => record.id === number(id));
 if (index === -1) return null;
 records[index] = { ...records[index] , ...changes , id: records[index].id};
 saveAll(table,records);
 return records[index];
 }

 function remove(table,id){
    records = getAll(table);
    const remaining = records.filter(record => record.id !== number(id));
    saveAll(table,remaining);
    return records.length !== remaining.length;
 }
 function find(table, predicate){
    return getAll(table).filter(predicate);
 }
localStorage.clear()


