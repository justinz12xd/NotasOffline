import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [nota, setNota] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    cargarNotas();
  }, []);

  const cargarNotas = async () => {
    try {
      const notasGuardadas = await AsyncStorage.getItem('notas');
      if (notasGuardadas !== null) setNotas(JSON.parse(notasGuardadas));
    } catch {
      Alert.alert('Error', 'No se pudieron cargar las notas');
    }
  };

  const guardarNotasEnStorage = async (nuevasNotas) => {
    try {
      await AsyncStorage.setItem('notas', JSON.stringify(nuevasNotas));
    } catch {
      Alert.alert('Error', 'No se pudieron guardar las notas');
    }
  };

  const agregarNota = () => {
    if (nota.trim() === '') {
      Alert.alert('Aviso', 'Ingrese una nota antes de guardar');
      return;
    }

    const nuevaNota = {
      id: Date.now().toString(),
      texto: nota.trim(),
      fecha: new Date().toLocaleString(),
      sincronizado: false,
    };

    const nuevasNotas = [nuevaNota, ...notas];
    setNotas(nuevasNotas);
    guardarNotasEnStorage(nuevasNotas);
    setNota('');
  };

  const eliminarNota = (id) => {
    Alert.alert('Confirmar eliminación', '¿Seguro que desea eliminar esta nota?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          const nuevasNotas = notas.filter((item) => item.id !== id);
          setNotas(nuevasNotas);
          guardarNotasEnStorage(nuevasNotas);
        },
      },
    ]);
  };

  const sincronizarNotas = () => {
    if (notas.length === 0) {
      Alert.alert('Aviso', 'No existen notas para sincronizar');
      return;
    }

    const notasSincronizadas = notas.map((item) => ({
      ...item,
      sincronizado: true,
    }));

    setNotas(notasSincronizadas);
    guardarNotasEnStorage(notasSincronizadas);
    Alert.alert('Sincronización', 'Las notas fueron marcadas como sincronizadas');
  };

  const notasFiltradas = useMemo(
    () =>
      notas.filter((n) =>
        n.texto.toLowerCase().includes(busqueda.trim().toLowerCase())
      ),
    [notas, busqueda]
  );

  const pendientes = notas.filter((n) => !n.sincronizado).length;
  const sincronizadas = notas.filter((n) => n.sincronizado).length;

  return (
    <View style={styles.container}>
      <View style={styles.orbita} />
      <View style={styles.orbita2} />
      <Text style={styles.titulo}>✦ Mis Notas Offline</Text>
      <Text style={styles.descripcion}>Registra notas locales aunque no tengas internet.</Text>

      <TextInput
        style={styles.input}
        placeholder="Escriba una nota"
        value={nota}
        onChangeText={setNota}
      />

      <TouchableOpacity style={styles.boton} onPress={agregarNota}>
        <Text style={styles.textoBoton}>Guardar nota</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonSincronizar} onPress={sincronizarNotas}>
        <Text style={styles.textoBoton}>Simular sincronización</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Buscar nota..."
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <Text style={styles.contador}>
        Pendientes: {pendientes} | Sincronizadas: {sincronizadas}
      </Text>

      <Text style={styles.subtitulo}>Notas guardadas</Text>

      {notasFiltradas.length === 0 ? (
        <Text style={styles.sinDatos}>No existen notas para mostrar.</Text>
      ) : (
        <FlatList
          data={notasFiltradas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                item.sincronizado ? styles.cardSincronizada : styles.cardPendiente,
              ]}>
              <Text style={styles.textoNota}>{item.texto}</Text>
              <Text style={styles.fecha}>Fecha: {item.fecha}</Text>
              <Text
                style={[
                  styles.estado,
                  item.sincronizado ? styles.estadoSincronizado : styles.estadoPendiente,
                ]}>
                Estado: {item.sincronizado ? 'Sincronizada' : 'Pendiente'}
              </Text>

              <TouchableOpacity
                style={styles.botonEliminar}
                onPress={() => eliminarNota(item.id)}>
                <Text style={styles.textoEliminar}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 22, paddingTop: 55, backgroundColor: '#07130d' },
  orbita: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(34,197,94,0.10)',
    top: -80,
    right: -60,
  },
  orbita2: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(16,185,129,0.12)',
    bottom: 80,
    left: -70,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#c7f9cc',
    letterSpacing: 0.7,
    textShadowColor: 'rgba(74,222,128,0.45)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  descripcion: { fontSize: 15, textAlign: 'center', color: '#93c5aa', marginBottom: 20 },
  input: {
    backgroundColor: '#10231a',
    borderWidth: 1,
    borderColor: '#1f4d36',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
    color: '#eafff2',
  },
  boton: {
    backgroundColor: '#0f5132',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#34d399',
  },
  botonSincronizar: {
    backgroundColor: '#0a7a46',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#6ee7b7',
  },
  textoBoton: { color: '#ecfdf5', fontWeight: 'bold', fontSize: 16 },
  contador: { textAlign: 'center', color: '#86efac', marginBottom: 10, fontWeight: '600' },
  subtitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#bbf7d0' },
  sinDatos: { textAlign: 'center', color: '#94a3b8', marginTop: 20 },
  card: {
    backgroundColor: '#10241b',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderWidth: 1,
    borderColor: '#1f4d36',
  },
  cardPendiente: { borderLeftColor: '#facc15' },
  cardSincronizada: { borderLeftColor: '#4ade80' },
  textoNota: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#e6fff1',
  },
  fecha: { color: '#9fb6a8', fontSize: 13, marginBottom: 4 },
  estado: { fontWeight: 'bold', marginBottom: 10 },
  estadoPendiente: { color: '#facc15' },
  estadoSincronizado: { color: '#4ade80' },
  botonEliminar: {
    backgroundColor: '#7f1d1d',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoEliminar: { color: '#fee2e2', fontWeight: 'bold' },
});
