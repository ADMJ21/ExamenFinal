const Vehiculo = require('../Modelos/vehiculo45');

exports.mostrarTodos = async (req, res) => {
  try {
    const vehiculos = await Vehiculo.getAll();
    res.render('index45', { vehiculos });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error al obtener vehículos');
    res.render('index45', { vehiculos: [] });
  }
};

exports.mostrarUno = async (req, res) => {
  try {
    const id = req.params.id;
    const veh = await Vehiculo.getById(id);
    if (!veh) return res.status(404).send('Vehículo no encontrado');
    res.render('show45', { veh });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al obtener vehículo');
  }
};

exports.formCrear = (req, res) => {
  res.render('show45', { veh: null });
};

exports.crearVehiculo = async (req, res) => {
  try {
    // Validación básica
    const { placa, marca, modelo, anio } = req.body;
    const errors = [];
    if (!placa || placa.trim() === '') errors.push('La placa es obligatoria');
    if (!marca || marca.trim() === '') errors.push('La marca es obligatoria');

    if (errors.length) {
      // Guardar valores del formulario en session para repoblar
      req.session.form = { placa, marca, modelo, anio };
      req.flash('error', errors);
      return res.redirect('/vehiculos/crear');
    }

    await Vehiculo.create(req.body);
    req.flash('success', 'Vehículo creado correctamente');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error al crear vehículo');
    res.redirect('/vehiculos/crear');
  }
};

exports.actualizarVehiculo = async (req, res) => {
  try {
    const id = req.params.id;
    const { placa, marca, modelo, anio } = req.body;
    const errors = [];
    if (!placa || placa.trim() === '') errors.push('La placa es obligatoria');
    if (!marca || marca.trim() === '') errors.push('La marca es obligatoria');

    if (errors.length) {
      req.session.form = { placa, marca, modelo, anio };
      req.flash('error', errors);
      return res.redirect(`/vehiculos/editar/${id}`);
    }

    await Vehiculo.update(id, req.body);
    req.flash('success', 'Vehículo actualizado correctamente');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error al actualizar vehículo');
    res.redirect('/');
  }
};

exports.eliminarVehiculo = async (req, res) => {
  try {
    const id = req.params.id;
    await Vehiculo.delete(id);
    req.flash('success', 'Vehículo eliminado correctamente');
    res.redirect('/');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Error al eliminar vehículo');
    res.redirect('/');
  }
};
