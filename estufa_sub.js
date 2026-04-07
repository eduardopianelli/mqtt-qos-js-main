import mqtt from "mqtt";

const options = {
  clientId: "monitor_estufa_principal",
  clean: false 
};

const client = mqtt.connect("mqtt://localhost:1883", options);

const topicos = [
  "estufa/temp/ambiente",
  "estufa/agua/nivel",
  "estufa/alerta/incendio"
];

client.on("connect", (connack) => {
  console.log(`Monitor Estufa: Conectado (Sessão recuperada: ${connack.sessionPresent})`);
  
  client.subscribe(topicos, { qos: 2 }, () => {
    console.log("Inscrito em todos os tópicos de monitoramento");
  });
});

client.on("message", (topic, msg) => {
  console.log(`\n[RECEBIDO] Tópico: ${topic}`);
  console.log(`Dados: ${msg.toString()}`);
});
