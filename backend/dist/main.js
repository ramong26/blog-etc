"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const getCorsOrigins = () => {
    const origins = process.env.CORS_ORIGINS ?? 'http://localhost:3000';
    if (origins.trim() === '*') {
        return '*';
    }
    return origins
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
};
async function bootstrap() {
    const bootLogger = new common_1.Logger('Bootstrap NestJS');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: getCorsOrigins(),
    });
    await app.listen(process.env.PORT ?? 8000);
    bootLogger.log(`Server is running on port ${process.env.PORT ?? 8000}`);
}
bootstrap();
//# sourceMappingURL=main.js.map