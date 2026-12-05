// Copies the built card into the integration, which serves it at /dabstracter/dabstracter-charger-card.js
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("../custom_components/dabstracter/www", { recursive: true });
copyFileSync("dist/dabstracter-charger-card.js", "../custom_components/dabstracter/www/dabstracter-charger-card.js");
console.log("copied to custom_components/dabstracter/www/");
