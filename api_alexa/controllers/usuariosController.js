const db = require('../firebase');

exports.registrarUsuario = async (req, res) => {
    const { nombre, usuario, contrasena } = req.body;

    try {
        const snapshot = await db.collection('usuarios').where('usuario', '==', usuario).get();
        if (!snapshot.empty) {
            return res.status(400).json({ error: 'El usuario ya existe' });
        }

        const newUser = await db.collection('usuarios').add({ nombre, usuario, contrasena });
        res.json({ id: newUser.id, nombre, usuario });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar usuario', details: error.message });
    }
};

exports.iniciarSesion = async (req, res) => {
    const { usuario, contrasena } = req.body;

    try {
        const snapshot = await db.collection('usuarios').where('usuario', '==', usuario).limit(1).get();
        if (snapshot.empty) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        const userDoc = snapshot.docs[0];
        if (userDoc.data().contrasena !== contrasena) {
            return res.status(401).json({ error: 'Contraseña incorrecta' });
        }

        res.json({ id: userDoc.id, nombre: userDoc.data().nombre });
    } catch (error) {
        res.status(500).json({ error: 'Error al iniciar sesión', details: error.message });
    }
};
