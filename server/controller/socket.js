const SocketIO = require("socket.io");
const { trigger, reply, alternative, coronavirus } = require("../models/data");

function processMessage(input) {
  console.log(input);
  let output;
  let text = input.toLowerCase().replace(/[^\w\s\d]/gi, "");

  text = text
    .replace(/ a /g, " ")
    .replace(/i feel /g, "")
    .replace(/whats/g, "what is")
    .replace(/please /g, "")
    .replace(/ please/g, "");

  const match = compare(trigger, reply, text);
  if (match) {
    output = match;
  } else if (text.match(/coronavirus/gi)) {
    output = coronavirus[Math.floor(Math.random() * coronavirus.length)];
  } else {
    output = alternative[Math.floor(Math.random() * alternative.length)];
  }
  return output;
}

function compare(triggerArray, replayArray, string){
  // console.log(triggerArray);
    let item;
    for(let x = 0; x < triggerArray.length; x++){
        for(let y = 0; y < replayArray.length; y++){
            if(triggerArray[x][y] == string){
                let items = replayArray[x];
                item = items[Math.floor(Math.random() * items.length)];
            }
        }
    }
    return item;
}

function setSocketInstance(server){
    const io = SocketIO(server, { cors: { origin: '*' } });
    io.on('connection', (socket) => {
        socket.on('message', (data) => {
            const output = processMessage(data);
            const replyData = {
                outputMessage: output
            }
            console.log(replyData);
        socket.emit('reply',replyData);
        })
    })
}

module.exports = {setSocketInstance}