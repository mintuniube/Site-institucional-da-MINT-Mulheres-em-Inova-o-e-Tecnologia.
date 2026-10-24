import { app } from "./app";
import { env } from "./env";
import { prisma } from "./lib/prisma";

const server = app.listen(env.PORT, () => {
  console.log(`MINT API rodando na porta ${env.PORT}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  });
}
