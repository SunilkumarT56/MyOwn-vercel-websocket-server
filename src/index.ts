import { Server } from "socket.io";
import { Redis } from "ioredis";

const io = new Server(4001, { cors: { origin: "*" } });

const sub = new Redis();

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("join", (deploymentId) => {
    socket.join(deploymentId);
    sub.subscribe(`logs:${deploymentId}`);
  });
});

sub.on("message", (channel: any, message: any) => {
  const id = channel.split(":")[1];
  io.to(id).emit("log", message);
});
