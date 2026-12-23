import swaggerAutogen from "swagger-autogen";

const outputFile = "./swagger.json";
const endpointsFiles = ["../routes/api.ts"];

const doc = {
    info: {
        title: "beAcara API",
        description: "API documentation for beAcara",
        version: "1.0.0",
    },
    servers: [
        {
            url: "http://localhost:3000/api",
            description: "Local development server",
        },
        {
            url: "https://beacara.vercel.app/api",
            description: "Production server",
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
                type: "object",
                required: ["identifier", "password"],
                properties: {
                    identifier: {
                        type: "string",
                        example: "royan",
                    },
                    password: {
                        type: "string",
                        format: "password",
                        example: "12345678",
                    },
                },
            },
            RegisterRequest: {
                type: "object",
                required: ["name", "identifier", "password"],
                properties: {
                    name: {
                        type: "string",
                        example: "Royan",
                    },
                    identifier: {
                        type: "string",
                        example: "royan",
                    },
                    password: {
                        type: "string",
                        format: "password",
                        example: "12345678",
                    },
                },
            },
            ActivationRequest: {
                type: "object",
                required: ["code"],
                properties: {
                    code: {
                        type: "string",
                        example: "absajsaowdfnwoq21ewq",
                    },
                },
            },
        },
    },
};

swaggerAutogen({ openapi: "3.0.0" })(outputFile, endpointsFiles, doc);
