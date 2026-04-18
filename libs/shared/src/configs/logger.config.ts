export const getLoggerConfig = () => {
  const isDev = process.env.NODE_ENV !== 'production';

  return {
    pinoHttp: {
      level: isDev ? 'debug' : 'info',

      transport: isDev
        ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              singleLine: true,
              translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
              ignore: 'pid,hostname',
              messageFormat: '[{context}] {msg}',
            },
          }
        : {
            targets: [
              {
                target: 'pino/file',
                options: { destination: './logs/app.log' },
                level: 'info',
              },
              {
                target: 'pino/file',
                options: { destination: './logs/error.log' },
                level: 'error',
              },
            ],
          },
    },
  };
};
