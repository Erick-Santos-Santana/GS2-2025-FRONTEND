import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import api from '../services/api';

export default function AlertScreen() {
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    api.get('/alertas').then(res => setAlertas(res.data));
  }, []);

  return (
    <View>
      <Text>Alertas Atuais</Text>
      {alertas.map((a, i) => (
        <Text key={i}>{a.nivel}: {a.mensagem}</Text>
      ))}
    </View>
  );
}
