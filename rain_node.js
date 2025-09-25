const net = require("net");
const host = "127.0.0.1";
const port = 6000;
const region = process.argv[2] || "North";
const client = net.createConnection(port, host, () => {
    console.log("Rain Sensor Connected", region);
    setInterval(() => {
        const now = new Date();
        let month = now.getMonth();
        let rainBase = (month >= 5 && month <= 8) ? 60 + Math.random()*70 : 10 + Math.random()*60;
        if (region === "East") rainBase += 20;
        const rain = Math.round(rainBase*10)/10;
        client.write(`rain,${rain},${region}`);
    }, 2000);
});
client.on("data", (data) => {});
client.on("error", (error) => {});
client.on("close", () => {});

