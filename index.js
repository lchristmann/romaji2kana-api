import { convert } from './convert.js';

// entrypoint of the AWS Lambda function
export const handler = async (event) => {
    // queryStringParameters is null if the request has no query string at all
    const q = event.queryStringParameters?.q;
    if (q === undefined) {
        return formatResponse(400, {message: 'Missing required query parameter: q'}, {"x-amzn-ErrorType": "BadRequestException"});
    }

    // event.resource is e.g. "/v1/is/hiragana"
    return formatResponse(200, convert(event.resource, q));
}

// format the response for API Gateway in the Lambda function response format 1.0
function formatResponse(statusCode, body, headers = {}) {
    return {
        "statusCode": statusCode,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*", // CORS: allow browsers to call the API from any website
            ...headers
        },
        "isBase64Encoded": false,
        "body": JSON.stringify(body)
    }
}
