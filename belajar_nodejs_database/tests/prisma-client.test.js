const { PrismaClient } = require("@prisma/client");

describe("ENV CHECK", () => {
  it("print DATABASE_URL", () => {
    console.log("DATABASE_URL =", process.env.DATABASE_URL);
    expect(process.env.DATABASE_URL).toBeDefined();
  });
});
