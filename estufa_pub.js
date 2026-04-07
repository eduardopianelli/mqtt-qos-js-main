import mqtt from "mqtt";

const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  console.log("Sensores da Estufa: Conectados ao Mosquitto");

  // Sensor 1: Temperatura Ambiente (QoS 0) - a cada 5 segundos
  setInterval(() => {
    const data = JSON.stringify({ temp: (Math.random() * 10 + 25).toFixed(2), unit: "°C" });
    client.publish("estufa/temp/ambiente", data, { qos: 0 });
    console.log("Enviado Temp (QoS 0):", data);
  }, 5000);

  // Sensor 2: Nível do Reservatório (QoS 1) - a cada 30 segundos
  setInterval(() => {
    const data = JSON.stringify({ nivel: Math.floor(Math.random() * 100), unit: "%" });
    client.publish("estufa/agua/nivel", data, { qos: 1 });
    console.log("Enviado Nível Água (QoS 1):", data);
  }, 30000);

  // Sensor 3: Detector de Incêndio (QoS 2) - Evento único após 15 segundos
  setTimeout(() => {
    const data = JSON.stringify({ alerta: "FOGO!", acao: "EXTINTORES ATIVADOS" });
    client.publish("estufa/alerta/incendio", data, { qos: 2 });
    console.log(" CRÍTICO: Alerta de Incêndio Enviado (QoS 2)");
  }, 15000);
});
