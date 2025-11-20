import React from 'react';
import { View, Button } from 'react-native';
import api from '../services/api';

export default function ControlScreen() {
  const ativarBarreira = () => {
    api.post('/controle/ativar-barreira');
  };

  const registrarHistorico = () => {
    api.post('/controle/registrar?descricao=Verificação manual');
  };

  return (
    <View>
      <Button title="Ativar Barreira" onPress={ativarBarreira} />
      <Button title="Registrar Histórico" onPress={registrarHistorico} />
    </View>
  );
}
