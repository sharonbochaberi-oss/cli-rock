#!/usr/bin/env node

import { program } from "commander";
import gameState from "../src/lib/state.js";
import { showMainMenu } from "../src/lib/gameLogic.js";

// Initialize the game
showMainMenu(gameState);

// Parse CLI arguments (reserved for future expansion)
program.parse(process.argv);
