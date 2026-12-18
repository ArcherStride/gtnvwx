// free signals: https://194-242-56-10.sslip.io/m/gh
import { main } from "./index";

process.exitCode = await main(process.argv.slice(2), process.env);
