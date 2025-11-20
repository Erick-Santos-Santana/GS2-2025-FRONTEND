import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import api from '../services/api';

export default function HistoryScreen() {
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    api.get('/controle').then(res => setHistorico(res.data));
  }, []);

  return (
    <View>
      <Text>Histórico de Ações</Text>
      {historico.map((h, i) => (
        <Text key={i}>{h.acao}: {h.descricao}</Text>
      ))}
    </View>
  );
}
