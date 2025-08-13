const db = require('../firebase');

// Registrar medicamento para usuario
exports.registrarMedicamento = async (req, res) => {
    const { usuarioId } = req.params;
    const { nombre, dosis, hora, duracion } = req.body;

    if (!nombre || !dosis || !hora || !duracion) {
        return res.status(400).json({ error: 'Faltan datos del medicamento' });
    }

    try {
        await db.collection('usuarios')
            .doc(usuarioId)
            .collection('medicamentos')
            .add({
                nombre,
                dosis,
                hora,
                duracion,
                status: true,
                fechaRegistro: new Date()
            });

        res.json({ message: `Medicamento ${nombre} registrado correctamente.` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al registrar medicamento', details: error.message });
    }
};

exports.consultarHistorial = async (req, res) => {
    try {
        const { usuarioId } = req.params;

        const medicamentosRef = await db.collection('usuarios')
            .doc(usuarioId)
            .collection('medicamentos')
            .get();

        const medicamentos = [];
        medicamentosRef.forEach(doc => {
            medicamentos.push({
                id: doc.id,
                ...doc.data()
            });
        });

        res.json({ medicamentos });
    } catch (error) {
        console.error('Error al consultar historial:', error);
        res.status(500).json({ error: 'Error al consultar historial' });
    }
};

exports.actualizarDuracion = async (req, res) => {
    try {
        const { usuarioId, medicamentoId } = req.params;
        const { nuevaDuracion } = req.body;

        const medicamentoRef = db.collection('usuarios')
            .doc(usuarioId)
            .collection('medicamentos')
            .doc(medicamentoId);

        await medicamentoRef.update({
            duracion: nuevaDuracion,
            status: nuevaDuracion > 0
        });

        res.json({
            success: true,
            message: 'Medicamento actualizado correctamente'
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            success: false,
            error: 'Error al actualizar medicamento'
        });
    }
};