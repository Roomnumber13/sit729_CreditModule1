const net = require("net");
const host = "127.0.0.1";
const port = 6000;
const region = process.argv[2] || "North";
const client = net.createConnection(port, host, () => {
    console.log("Request Connected", region);
    setInterval(() => {
        client.write(`request,0,${region}`);
    }, 3000);
});
client.on("data", (data) => {
    console.log(`From ${region}: ${data}`);
});
client.on("error", (error) => {});
client.on("close", () => {});
