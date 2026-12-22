import swaggerAutogen from "swagger-autogen";

const outputFile = "./swagger.json";
const endpointsFiles = ["../routes/api.ts"];
const doc = {
    info: {
        version: "1.0.0",
        title: "Documentation API",
        description: "Documentation API for beAcara",
    },
    servers: [
        {
            url: "http://localhost:3000/api",
            description: "Local development server",
        },
        {
            url: "https://beacara.vercel.app/api",
            description: "Deploy Production server",
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },
        schemas: {
            LoginRequest: {
                identifier: "royan",
                password: "12345678",
            },
        },
    },
};

swaggerAutogen({ openapi: "3.0.0" })(outputFile, endpointsFiles, doc);
