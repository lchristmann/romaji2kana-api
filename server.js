import express from 'express';
import { endpoints } from './convert.js';
import { handler } from './index.js';

// local development server: calls the Lambda handler the way API Gateway does
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello world!');
});

app.get(endpoints, async (req, res) => {
    // API Gateway passes null if there are no query parameters, and the last value if one is repeated
    const params = Object.fromEntries(new URL(req.url, 'http://localhost').searchParams);
    const event = {
        resource: req.path,
        path: req.path,
        queryStringParameters: Object.keys(params).length ? params : null
    };
    console.log(event);

    const response = await handler(event);
    res.status(response.statusCode).set(response.headers).send(response.body);
});

app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
});
