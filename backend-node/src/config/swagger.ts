import swaggerJsdoc from 'swagger-jsdoc';

export const setupSwagger = () => {
    const options = {
        definition: {
            openapi: '3.0.0',
            info: {
                title: 'Hospital Management System API',
                version: '1.0.0',
                description: 'API documentation for HMS',
            },
            servers: [
                {
                    url: 'http://localhost:8080',
                    description: 'Development server',
                },
            ],
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT',
                    },
                },
            },
            security: [
                {
                    bearerAuth: [],
                },
            ],
        },
        apis: ['./src/routes/*.ts', './src/models/*.ts'],
    };

    return swaggerJsdoc(options);
};
