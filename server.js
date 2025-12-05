const express = require('express');
const cors = require('cors');
const supabase = require('./config/supabase');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas básicas
app.get('/', (req, res) => {
  res.json({ message: 'Backend de CrediCoop funcionando' });
});

// Rutas de autenticación
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    res.json({ user: data.user, session: data.session });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Rutas para socios
app.get('/api/socios', async (req, res) => {
  try {
    const { data, error } = await supabase.from('socios').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/socios', async (req, res) => {
  const { cedula, nombre, apellido, email, telefono, direccion } = req.body;
  try {
    const { data, error } = await supabase.from('socios').insert([{ cedula, nombre, apellido, email, telefono, direccion }]);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/socios/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;
  try {
    const { data, error } = await supabase.from('socios').update({ nombre, email, telefono }).eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/socios/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('socios').delete().eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Rutas para préstamos
app.get('/api/prestamos', async (req, res) => {
  try {
    const { data, error } = await supabase.from('prestamos').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/prestamos', async (req, res) => {
  const { socio_id, monto, tasa_interes, plazo } = req.body;
  try {
    const { data, error } = await supabase.from('prestamos').insert([{ socio_id, monto, tasa_interes, plazo }]);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/prestamos/:id', async (req, res) => {
  const { id } = req.params;
  const { socio_id, monto, tasa_interes, plazo } = req.body;
  try {
    const { data, error } = await supabase.from('prestamos').update({ socio_id, monto, tasa_interes, plazo }).eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/prestamos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('prestamos').delete().eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});