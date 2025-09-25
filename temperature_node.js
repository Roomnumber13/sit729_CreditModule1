const net = require("net");
const host = "127.0.0.1";
const port = 6000;
const region = process.argv[2] || "North";
const client = net.createConnection(port, host, () => {
    console.log("Temp Sensor Connected", region);
    setInterval(() => {
        //Simulate temp based on time of day and year
        const now = new Date();
        let hour = now.getHours();
        let month = now.getMonth();
        let base = (hour > 5 && hour < 18) ? 15 + Math.random()*12 : 7 + Math.random()*6;
        if (month >= 11 || month <= 1) base += 10; //Summer
        if (region === "North") base += 2;
        const temp = Math.round(base*10)/10;
        client.write(`temp,${temp},${region}`);
    }, 2000);
});
client.on("data", (data) => {});
client.on("error", (error) => {});
client.on("close", () => {});
