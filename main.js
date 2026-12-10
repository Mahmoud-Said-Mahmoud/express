/*
  1- What is the Node.js Event Loop?
     The Event Loop manages async callbacks and runs them when
     the current JavaScript code has finished. It allows Node.js
     to handle non-blocking I/O using a single main thread.

  2- What is Libuv and what role does it play in Node.js?
     Libuv is a C library that helps Node.js handle async operations.
     It provides the Event Loop and thread pool, and works with
     the operating system to manage I/O operations.

  3- How does Node.js handle asynchronous operations under the hood?
     Node.js delegates the operation to the operating system or
     Libuv's thread pool, depending on its type.
     The main thread continues running other code.
     When the operation finishes, its callback is scheduled
     to run when the main thread is available.

  4- What is the difference between the Call Stack, Event Queue, and Event Loop?
     Call Stack: Tracks the functions currently running.
     It follows Last In, First Out (LIFO).

     Event Queue: Holds callbacks that are ready and waiting to run.
     Node.js has multiple queues for different phases.

     Event Loop: Manages these phases and runs queued callbacks
     after the current JavaScript code finishes.

  5- What is the Node.js Thread Pool and how do you set its size?
     The thread pool is a group of threads managed by Libuv.
     It handles certain operations without blocking the main thread.
     Its default size is 4 threads. We can change it by setting
     the UV_THREADPOOL_SIZE environment variable before starting Node.js.

  6- How does Node.js handle blocking and non-blocking code execution?
     Blocking code keeps the main thread busy until it finishes,
     so other JavaScript code has to wait.

     Non-blocking code allows the main thread to continue running
     other code while the operation is in progress.
     When it finishes, its callback is scheduled to run.
*/

const express = require("express");
const path = require("node:path");
const fs = require("node:fs/promises");
const app = express();
const srcPath = path.resolve("./users.json");
const srcPathUsers = path.resolve("./more-users.json");
const body = express.json();
app.use(express.json());

app.post("/user", async (req, res, next) => {
  try {
    const userNew = req.body;

    const check = await fs.readFile(srcPath, "utf-8");
    let readFilesave = check.trim() ? JSON.parse(check) : {};
    if (readFilesave.email == userNew.email) {
      res.status(409).json({ message: "email already exists" });
      return;
    }
    const datafrombody = JSON.stringify(userNew);
    await fs.writeFile(srcPath, datafrombody);

    res.status(201).json({ message: "User added successfully." });
  } catch (error) {
    res.status(500).json({ message: "server error" });
  }
  next();
});

app.patch("/user/:userId", async (req, res, next) => {
  try {
    const readFile = await fs.readFile(srcPath);
    const pareData = JSON.parse(readFile);
    if (Number(req.params.userId) == pareData.id) {
      pareData.age = req.body.age;
      await fs.writeFile(srcPath, JSON.stringify(pareData));
      res.status(201).json({ message: "User age updated successfully" });
      return;
    }

    return res.status(404).json({ message: "USER ID not Found" });
  } catch (error) {
    console.log(error);
  }
  next();
});

app.delete("/user/:userId", async (req, res, next) => {
  try {
    const readFile = await fs.readFile(srcPath);
    const pareData = JSON.parse(readFile);
    if (Number(req.params.userId) == pareData.id) {
      await fs.writeFile(srcPath, JSON.stringify({}));
      res.status(201).json({ message: "User deleted updated successfully" });
      return;
    }
    return res.status(404).json({ message: "USER ID not Found" });
  } catch (error) {
    console.log(error);
  }
  next();
});

app.get("/user/getByName", async (req, res, next) => {
  try {
    const readFile = await fs.readFile(srcPath);
    const pareData = JSON.parse(readFile);
    if (req.query.name == pareData.name) {
      await fs.writeFile(srcPath, JSON.stringify(pareData));
      res.status(201).json(pareData);
      return;
    }
    return res.status(404).json({ message: "USER name not Found" });
  } catch (error) {
    console.log(error);
  }
  next();
});

app.get("/user/filter", async (req, res, next) => {
  try {
    const Allusers = await fs.readFile(srcPathUsers, "utf-8");
    parseUsers = JSON.parse(Allusers);
   
      const newUsers = parseUsers.filter((user) => {
        return user.age >= req.query.minAge;
      });
      res.status(201).json(newUsers);
     if (newUsers.length > 0) {
      return res.status(200).json(newUsers);
    }
   
    res.status(201).json("no user found");

  } catch (error) {
  }

  next();
});

app.get("/user/:userId", async (req, res, next) => {
  try {
    const readFile = await fs.readFile(srcPath);
    const pareData = JSON.parse(readFile);
    console.log(req.params.userId);
    if (req.params.userId == pareData.id) {
      await fs.writeFile(srcPath, JSON.stringify(pareData));
      res.status(201).json(pareData);
      return;
    }
    return res.status(404).json({ message: "USER name not Found" });
  } catch (error) {
    console.log(error);
  }
  next();
});

app.get("/user", async (req, res, next) => {
  try {
    const readFile = await fs.readFile(srcPath);
    const pareData = JSON.parse(readFile);
    res.status(201).json(pareData);
  } catch (error) {
    console.log(error);
  }
  next();
});




app.listen(3000, () => {
  console.log(`server run `);
});
