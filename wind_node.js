const net = require("net");
const host = "127.0.0.1";
const port = 6000;
const region = process.argv[2] || "North";
const client = net.createConnection(port, host, () => {
    console.log("Wind Sensor Connected", region);
    setInterval(() => {
        const now = new Date();
        let month = now.getMonth();
        let windBase = (month >= 8 && month <= 10) ? 35 + Math.random()*30 : 10 + Math.random()*20; //windy in spring
        if (region === "South") windBase += 10;
        const wind = Math.round(windBase*10)/10;
        client.write(`wind,${wind},${region}`);
    }, 2000);
});
client.on("data", (data) => {});
client.on("error", (error) => {});
client.on("close", () => {});

