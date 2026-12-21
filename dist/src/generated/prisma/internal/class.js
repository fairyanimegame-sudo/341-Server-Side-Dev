import * as runtime from "@prisma/client/runtime/client";
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "mysql",
    "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"mysql\"\n}\n\nmodel Book {\n  id        Int      @id @default(autoincrement())\n  title     String   @db.VarChar(150)\n  author    String   @db.VarChar(100)\n  category  String   @db.VarChar(30)\n  price     Decimal  @db.Decimal(10, 2)\n  year      Int\n  isbn      String?  @unique @db.VarChar(17)\n  stock     Int      @default(0)\n  createdAt DateTime @default(now())\n\n  @@map(\"books\")\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Book\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"author\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"category\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"price\",\"kind\":\"scalar\",\"type\":\"Decimal\"},{\"name\":\"year\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"isbn\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"stock\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":\"books\",\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Book.findUnique\",\"Book.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Book.findFirst\",\"Book.findFirstOrThrow\",\"Book.findMany\",\"data\",\"Book.createOne\",\"Book.createMany\",\"Book.updateOne\",\"Book.updateMany\",\"create\",\"update\",\"Book.upsertOne\",\"Book.deleteOne\",\"Book.deleteMany\",\"having\",\"_count\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Book.groupBy\",\"Book.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"title\",\"author\",\"category\",\"price\",\"year\",\"isbn\",\"stock\",\"createdAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"search\",\"_relevance\",\"set\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "OwkODBoAACoAMBsAAAQAEBwAACoAMB0CAAAAAR4BACwAIR8BACwAISABACwAISEQAC0AISICACsAISMBAAAAASQCACsAISVAAC8AIQEAAAABACABAAAAAQAgDBoAACoAMBsAAAQAEBwAACoAMB0CACsAIR4BACwAIR8BACwAISABACwAISEQAC0AISICACsAISMBAC4AISQCACsAISVAAC8AIQIjAAAwACAyAAA7ACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAJHQIAAAABHgEAAAABHwEAAAABIAEAAAABIRAAAAABIgIAAAABIwEAAAABJAIAAAABJUAAAAABAQgAAAkAIAkdAgAAAAEeAQAAAAEfAQAAAAEgAQAAAAEhEAAAAAEiAgAAAAEjAQAAAAEkAgAAAAElQAAAAAEBCAAACwAwCR0CADgAIR4BADYAIR8BADYAISABADYAISEQADcAISICADgAISMBADkAISQCADgAISVAADoAIQIAAAABACAIAAANACAJHQIAOAAhHgEANgAhHwEANgAhIAEANgAhIRAANwAhIgIAOAAhIwEAOQAhJAIAOAAhJUAAOgAhAgAAAAQAIAgAAA8AIAMAAAABACANAAAJACAOAAANACABAAAAAQAgAQAAAAQAIAYTAAAxACAUAAAyACAVAAA1ACAWAAA0ACAXAAAzACAjAAAwACAMGgAAGAAwGwAAFQAQHAAAGAAwHQIAGQAhHgEAGgAhHwEAGgAhIAEAGgAhIRAAGwAhIgIAGQAhIwEAHAAhJAIAGQAhJUAAHQAhAwAAAAQAIAMAABQAMBIAABUAIAMAAAAEACADAAAFADAEAAABACAMGgAAGAAwGwAAFQAQHAAAGAAwHQIAGQAhHgEAGgAhHwEAGgAhIAEAGgAhIRAAGwAhIgIAGQAhIwEAHAAhJAIAGQAhJUAAHQAhDRMAAB8AIBQAACkAIBUAAB8AIBYAAB8AIBcAAB8AICYCAAAAAScCAAAABCgCAAAABCkCAAAAASoCAAAAASsCAAAAASwCAAAAAS0CACgAIQ8TAAAfACAWAAAnACAXAAAnACAmAQAAAAEnAQAAAAQoAQAAAAQpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAmACEuAQAAAAEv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"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.mysql.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.mysql.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
export function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map