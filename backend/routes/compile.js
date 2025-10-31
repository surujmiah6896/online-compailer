import express from "express";
import { VM } from "vm2";
import { exec } from "child_process";
import { promisify } from "util";
import { writeFile, unlink } from "fs/promises";
import { randomUUID } from "crypto";


const router = express.Router();
const execAsync = promisify(exec);