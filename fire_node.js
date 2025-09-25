const net = require("net");
const host = "127.0.0.1";
const port = 6000;
const region = process.argv[2] || "North";
const fireLevels = ["None", "Low", "Moderate", "Severe", "Extreme"];
const client = net.createConnection(port, host, () => {
    console.log("Fire Warn Sensor Connected", region);
    setInterval(() => {
        const now = new Date();
        let month = now.getMonth();
        let level;
        if (month >= 10 || month <= 1) { //Summer high risk
            level = Math.random() < 0.15 ? "Extreme" : Math.random() < 0.4 ? "Severe" : "Moderate";
        } else {
            level = Math.random() < 0.05 ? "Severe" : "Low";
        }
        client.write(`fire,${level},${region}`);
    }, 5000);
});
client.on("data", (data) => {});
client.on("error", (error) => {});
client.on("close", () => {});
