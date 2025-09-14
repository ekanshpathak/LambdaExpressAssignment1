import express from 'express';
import v1Router from "./routes/v1/v1Routes";

/**
 * DONOT DELETE THE BELOW app INSTANCE CREATION LINE i.e. const app = express();
 */
const app = express();

app.use("/api/v1", v1Router);
/**
 * DONOT DELETE THE BELOW EXPORT STATEMENT
 */
export default app;
