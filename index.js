let web = null
let id = 'ESP32LFS'

web = new Paho.MQTT.Client(
    'broker.hivemq.com',
    8884,
    id
)

web.connect ({
    useSSL: true,
    timeout: 3000,
    onSuccess: function() {
        alert('Conectado')
    },
    onFailure: function() {
        alert('Falha na conexão')
    }
})




// Função para o botão vermelho
function acaoVermelho() {
    const msg = new Paho.MQTT.Message("vermelho");
    msg.destinationName = "senai510/rianafof/ligar/vermelho";
    web.send(msg);
}

function desVermelho() {
    const msg = new Paho.MQTT.Message("vermelho");
    msg.destinationName = "senai510/rianafof/desligar/vermelho";
    web.send(msg);
}

// Função para o botão verde
function acaoVerde() {
    const msg = new Paho.MQTT.Message("verde");
    msg.destinationName = "senai510/rianafof/ligar/verde";
    web.send(msg);
}

function desVerde() {
    const msg = new Paho.MQTT.Message("verde");
    msg.destinationName = "senai510/rianafof/desligar/verde";
    web.send(msg);
}
