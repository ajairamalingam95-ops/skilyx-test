// libs/shared/src/decorators/api-docs.decorator.ts

import { applyDecorators } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { COMMON_ERROR_EXAMPLES } from "../constants/app.constant";

export function ApiAuthDocs(options: {
  summary: string;
  successDesc: string;
  successExample?: any;
  successStatus?: number;
  errorExamples?: { [statusCode: number]: { message: string; example?: any } };
  isSecure?: boolean;
}) {
  const { 
    summary, 
    successDesc, 
    successExample, 
    successStatus = 200, 
    errorExamples, 
    isSecure 
  } = options;

  const decorators = [
    ApiOperation({ summary }),

    ApiResponse({ 
      status: successStatus, 
      description: successDesc,
      schema: successExample ? { example: successExample } : undefined 
    }),

    // Global 500 error for every single API
    ApiResponse({ 
      status: 500, 
      description: 'Internal Server Error',
      schema: { 
        example: { 
            status: false, 
            statusCode: 500, 
            message: "Something went wrong on our side, mapla!", 
            data: null 
        } 
      }
    }),
  ];

  // Add specific errors passed in the options
  if (errorExamples) {
    Object.entries(errorExamples).forEach(([status, config]) => {
      decorators.push(ApiResponse({
        status: parseInt(status),
        description: config.message,
        schema: config.example ? { example: config.example } : undefined,
      }));
    });
  }

  // Automatically handle JWT padlock in Swagger
  if (isSecure) decorators.push(ApiBearerAuth('JWT-auth'));

  return applyDecorators(...decorators);
}

/**
 * SHORCUT WRAPPER:
 * Use this for 90% of your APIs to keep controllers super clean.
 */
export function ApiCommonAuthDocs(
  summary: string, 
  successDesc: string, 
  codes: number[] = [400, 401, 500],
  successStatus: number = 201
) {
  const errorExamples = {};
  
  codes.forEach(code => {
    if (COMMON_ERROR_EXAMPLES[code]) {
      errorExamples[code] = COMMON_ERROR_EXAMPLES[code];
    }
  });

  return ApiAuthDocs({
    summary,
    successDesc,
    successStatus,
    errorExamples,
    isSecure: codes.includes(401)
  });
}
