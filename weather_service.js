const net = require("net");
const port = 6000;

const regions = ['North', 'South', 'East', 'West']; //Add as needed
let dataStore = {};
regions.forEach(r => dataStore[r] = { temp: null, wind: null, rain: null, fire: null, updated: 0 });

const server = net.createServer((socket) => {
    console.log("Client connected" );
    socket.on("data", (data) => {
        const strData = data.toString().trim();
        //Format: type,value,region
        const [name, valueRaw, region] = strData.split(",");
        const value = parseFloat(valueRaw);
        if (!regions.includes(region)) {
            socket.write("error:unknown region");
            return;
        }
        let result = 'ok';
        switch (name) {
            case "temp":
                dataStore[region].temp = value;
                dataStore[region].updated = Date.now();
                break;
            case "rain":
                dataStore[region].rain = value;
                dataStore[region].updated = Date.now();
                break;
            case "wind":
                dataStore[region].wind = value;
                dataStore[region].updated = Date.now();
                break;
            case "fire":
                dataStore[region].fire = valueRaw; //fire warning may be string
                dataStore[region].updated = Date.now();
                break;
            case "request":
                //Only issue a warning if all data is available and recent
                let d = dataStore[region];
                let now = Date.now();
                if(
                    d.temp !== null &&
                    d.rain !== null &&
                    d.wind !== null &&
                    d.fire !== null &&
                    (now - d.updated < 10000) //10 secs freshness
                ) {
                    let msg = `Region: ${region}\nTemp: ${d.temp}, Wind: ${d.wind}, Rain: ${d.rain}, Fire: ${d.fire}\n`;
                    let warning = (d.temp > 37 && d.wind > 60 && d.rain < 30) || d.fire === "Extreme" ?
                        "WEATHER WARNING ⚠️" : "Everything fine";
                    result = msg + warning;
                } else {
                    result = `No recent data for region ${region}`;
                }
                break;
        }
        socket.write(result.toString());
    });
    socket.on("end", () => {
        console.log("Client disconnected" );
    });
    socket.on("error", (error) => {
        console.log(`Socket Error: ${error.message}` );
    });
});
server.listen(port, () => {
    console.log(`TCP socket server is running on port: ${port}`);
});
