const fs = require('fs').promises;
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'vehiculos.json');

async function readAll() {
  try {
    const content = await fs.readFile(DATA_PATH, 'utf8');
    return JSON.parse(content || '[]');
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeAll(rows) {
  await fs.mkdir(path.join(__dirname, '..', 'data'), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(rows, null, 2), 'utf8');
}

module.exports = {
  getAll: async () => {
    const rows = await readAll();
    // devolver en orden descendente por id
    return rows.sort((a, b) => b.id - a.id);
  },

  getById: async (id) => {
    const rows = await readAll();
    return rows.find((r) => String(r.id) === String(id));
  },

  create: async (veh) => {
    const rows = await readAll();
    const maxId = rows.reduce((m, r) => (r.id > m ? r.id : m), 0);
    const newId = maxId + 1;
    const newVeh = {
      id: newId,
      placa: veh.placa || null,
      marca: veh.marca || null,
      modelo: veh.modelo || null,
      anio: veh.anio || null
    };
    rows.push(newVeh);
    await writeAll(rows);
    return newId;
  },

  update: async (id, veh) => {
    const rows = await readAll();
    const idx = rows.findIndex((r) => String(r.id) === String(id));
    if (idx === -1) return 0;
    rows[idx] = {
      id: Number(id),
      placa: veh.placa || null,
      marca: veh.marca || null,
      modelo: veh.modelo || null,
      anio: veh.anio || null
    };
    await writeAll(rows);
    return 1;
  },

  delete: async (id) => {
    const rows = await readAll();
    const idx = rows.findIndex((r) => String(r.id) === String(id));
    if (idx === -1) return 0;
    rows.splice(idx, 1);
    await writeAll(rows);
    return 1;
  }
};
