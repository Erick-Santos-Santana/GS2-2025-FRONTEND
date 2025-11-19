import React from 'react';
import { View, Text, Button } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View>
      <Text>Bem-vindo ao Sistema de Alerta de Enchentes</Text>
      <Button title="Monitorar" onPress={() => navigation.navigate('Monitoramento')} />
    </View>
  );
}
