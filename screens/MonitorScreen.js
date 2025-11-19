import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import api from '../services/api';

export default function MonitorScreen() {
  const [sensores, setSensores] = useState([]);

  useEffect(() => {
    api.get('/sensores').then(res => setSensores(res.data));
  }, []);

  return (
    <View>
      <Text>Monitoramento de Sensores</Text>
      {sensores.map((s, i) => (
        <Text key={i}>{s.tipo}: {s.valor}</Text>
      ))}
    </View>
  );
}
