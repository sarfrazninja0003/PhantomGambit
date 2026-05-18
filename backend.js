// PHANTOM GAMBIT BACKEND (PRODUCTION STRUCTURE START)
// Node.js + Express + Prisma + Socket.io

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());

// --------------------
// HEALTH CHECK
// --------------------

app.get("/", (req, res) => {
  res.json({ status: "Phantom Gambit Backend Running" });
});

// --------------------
// TOURNAMENTS (DB)
// --------------------

app.get("/api/tournaments", async (req, res) => {
  const data = await prisma.tournament.findMany();
  res.json(data);
});

app.post("/api/tournaments", async (req, res) => {
  const tournament = await prisma.tournament.create({
    data: req.body,
  });
  res.json(tournament);
});

// --------------------
// TEAM REGISTRATION (DB)
// --------------------

app.post("/api/teams/register", async (req, res) => {
  const team = await prisma.team.create({
    data: {
      name: req.body.name,
      captain: req.body.captain,
      status: "pending",
    },
  });
  res.json(team);
});

app.get("/api/teams", async (req, res) => {
  const teams = await prisma.team.findMany();
  res.json(teams);
});

// --------------------
// PAYMENT SYSTEM
// --------------------

app.post("/api/payments", async (req, res) => {
  const payment = await prisma.payment.create({
    data: {
      teamId: req.body.teamId,
      screenshot: req.body.screenshot,
      status: "pending",
    },
  });
  res.json(payment);
});

app.get("/api/payments", async (req, res) => {
  const payments = await prisma.payment.findMany();
  res.json(payments);
});

// --------------------
// SOCKET CHAT
// --------------------

io.on("connection", (socket) => {
  socket.on("join_room", (room) => {
    socket.join(room);
  });

  socket.on("send_message", (data) => {
    io.to(data.room).emit("receive_message", data);
  });
});

// --------------------
// SERVER
// --------------------

const PORT = 5000;
server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

/*
PRISMA SCHEMA (ADD IN schema.prisma)

model Tournament {
  id        Int    @id @default(autoincrement())
  title     String
  prize     String
  slots     Int
  status    String
}

model Team {
  id       Int    @id @default(autoincrement())
  name     String
  captain  String
  status   String
}

model Payment {
  id        Int    @id @default(autoincrement())
  teamId    Int
  screenshot String
  status    String
}
*/
