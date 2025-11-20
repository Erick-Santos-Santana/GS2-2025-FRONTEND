# Grupo:
- Erick Santos Santana			      RM: 559206;
- Gabriel Trusnovec Mateus 		    RM: 550873;
- Otávio Antônio de Lima Kesan 		RM: 565830

# 📱 Flood Alert App - Frontend

Aplicativo mobile desenvolvido em **React Native com Expo** para monitoramento de sensores, alertas e controles relacionados a enchentes. Este projeto consome a API desenvolvida em Spring Boot.

---

## 🎯 Objetivo

Fornecer uma interface simples e intuitiva para:
- Visualizar dados de sensores (nível da água e clima)
- Gerar e consultar alertas
- Ativar barreiras de contenção
- Consultar histórico de ações

---

## 🧱 Tecnologias Utilizadas

- React Native
- Expo
- Axios (requisições HTTP)
- React Navigation (navegação entre telas)
- React Native Paper (UI components)

---

## 📦 Estrutura do Projeto
flood-alert-app/ 
├── components/ 
│ 
└── SensorCard.js 
├── screens/ 
│ 
├── WelcomeScreen.js 
│ 
├── MonitorScreen.js 
│ ├── AlertScreen.js 
│ ├── ControlScreen.js 
│ └── HistoryScreen.js 
├── services/ 
│ 
└── api.js 
├── App.js 
├── package.json

---

## 🔗 Conexão com o Backend

O backend roda em **Spring Boot** na porta `8080`.  
O frontend roda em **Expo** na porta `8081`.

No arquivo `services/api.js`, configure o IP da máquina onde o backend está rodando:

```js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.0.15:8080' // substitua pelo IP da sua máquina
});

export default api;

