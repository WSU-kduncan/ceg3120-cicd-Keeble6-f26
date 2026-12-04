
require('dotenv').config();

const express = require('express');
const crypto = require('crypto');
const { execFile } = require('child_process');

const app = express();

const PORT = 9000;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const DEPLOY_SCRIPT = '/home/ubuntu/deployment/refresh.sh';

if (!WEBHOOK_SECRET) {
    console.error('ERROR: WEBHOOK_SECRET is missing!');
    process.exit(1);
}

app.get('/', (req, res) => {
    res.status(200).send('GitHub Webhook Listener is running!');
});

app.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
    const signature = req.headers['x-hub-signature-256'];

    if (!signature || !Buffer.isBuffer(req.body)) {
        return res.status(401).send('Missing signature or payload');
    }

    const expectedSignature = 'sha256=' + crypto
        .createHmac('sha256', WEBHOOK_SECRET)
        .update(req.body)
        .digest('hex');

    const received = Buffer.from(signature);
    const expected = Buffer.from(expectedSignature);

    if (
        received.length !== expected.length ||
        !crypto.timingSafeEqual(received, expected)
    ) {
        console.log('Rejected webhook: invalid signature');
        return res.status(401).send('Invalid signature');
    }

    if (req.headers['x-github-event'] !== 'workflow_run') {
        return res.status(200).send('Event ignored');
    }

    let payload;

    try {
        payload = JSON.parse(req.body.toString());
    } catch (error) {
        return res.status(400).send('Invalid JSON payload');
    }

    const workflow = payload.workflow_run;

    if (
        payload.action !== 'completed' ||
        !workflow ||
        workflow.conclusion !== 'success' ||
        workflow.event !== 'push'
    ) {
        return res.status(200).send('Workflow not eligible for deployment');
    }

    console.log(
        `Successful GitHub Actions workflow completed: ${workflow.name}`
    );

    res.status(200).send('Successful workflow received. Deployment starting.');

    execFile('bash', [DEPLOY_SCRIPT], (error, stdout, stderr) => {
        if (error) {
            console.error('Deployment failed:', error);
            console.error(stderr);
            return;
        }

        console.log(stdout);

        if (stderr) {
            console.error(stderr);
        }

        console.log('Deployment completed successfully!');
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Webhook listener running on port ${PORT}`);
});
