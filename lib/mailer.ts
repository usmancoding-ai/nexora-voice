import tls from 'tls';

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendBookingEmails(
  emails: EmailPayload[]
): Promise<{ success: boolean; message: string; results: { to: string; success: boolean; error?: string }[] }> {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const user = process.env.SMTP_USER || 'info.nexoravoice@gmail.com';
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '') || '';
  const from = process.env.SMTP_FROM || `Nexora Voice <${user}>`;

  if (!pass) {
    console.warn('[SMTP WARNING] SMTP_PASS is not configured in .env.local.');
    return {
      success: false,
      message: 'SMTP credentials missing. Please set SMTP_PASS in .env.local to send live emails.',
      results: emails.map(e => ({ to: e.to, success: false, error: 'Missing SMTP_PASS' }))
    };
  }

  const results: { to: string; success: boolean; error?: string }[] = [];

  return new Promise((resolve) => {
    let buffer = '';
    let socket: tls.TLSSocket;

    const finish = (overallSuccess: boolean, msg: string) => {
      resolve({
        success: overallSuccess,
        message: msg,
        results
      });
    };

    try {
      socket = tls.connect(port, host, { rejectUnauthorized: false });
    } catch (err: any) {
      return finish(false, `TLS connection error: ${err.message}`);
    }

    const readResponse = (): Promise<{ code: number; message: string }> => {
      return new Promise((res, rej) => {
        const onData = (chunk: Buffer) => {
          buffer += chunk.toString('utf8');
          const lines = buffer.split(/\r?\n/);
          
          for (let i = lines.length - 1; i >= 0; i--) {
            const line = lines[i].trim();
            // In SMTP RFC 5321, terminal response line has 3 digits followed by SPACE
            if (/^\d{3} /.test(line)) {
              const code = parseInt(line.slice(0, 3), 10);
              const fullResponse = buffer;
              buffer = '';
              socket.removeListener('data', onData);
              socket.removeListener('error', onError);
              if (code >= 400) {
                return rej(new Error(`SMTP Server Error (${code}): ${line}`));
              }
              return res({ code, message: fullResponse });
            }
          }
        };

        const onError = (err: Error) => {
          socket.removeListener('data', onData);
          socket.removeListener('error', onError);
          rej(err);
        };

        socket.on('data', onData);
        socket.on('error', onError);
      });
    };

    const sendCommand = async (cmd: string) => {
      socket.write(cmd + '\r\n');
      return await readResponse();
    };

    socket.setTimeout(25000, () => {
      socket.destroy();
      finish(false, 'SMTP connection timeout after 25 seconds.');
    });

    socket.on('error', (err) => {
      console.error('[SMTP GLOBAL SOCKET ERROR]', err);
      finish(false, err.message);
    });

    (async () => {
      try {
        // Initial greeting
        await readResponse();

        // EHLO
        await sendCommand(`EHLO ${host}`);

        // Auth
        await sendCommand('AUTH LOGIN');
        await sendCommand(Buffer.from(user).toString('base64'));
        await sendCommand(Buffer.from(pass).toString('base64'));

        // Send each email sequentially on the authenticated socket
        for (const mail of emails) {
          try {
            await sendCommand(`MAIL FROM:<${user}>`);
            await sendCommand(`RCPT TO:<${mail.to}>`);
            await sendCommand('DATA');

            const boundary = '----=_Part_' + Date.now() + '_' + Math.random().toString(36).slice(2);
            const encodedSubject = `=?UTF-8?B?${Buffer.from(mail.subject).toString('base64')}?=`;

            const rawMessage = [
              `From: ${from}`,
              `To: <${mail.to}>`,
              `Subject: ${encodedSubject}`,
              'MIME-Version: 1.0',
              `Content-Type: multipart/alternative; boundary="${boundary}"`,
              '',
              `--${boundary}`,
              'Content-Type: text/plain; charset=UTF-8',
              'Content-Transfer-Encoding: base64',
              '',
              Buffer.from(mail.text || mail.html.replace(/<[^>]*>?/gm, '')).toString('base64'),
              '',
              `--${boundary}`,
              'Content-Type: text/html; charset=UTF-8',
              'Content-Transfer-Encoding: base64',
              '',
              Buffer.from(mail.html).toString('base64'),
              '',
              `--${boundary}--`,
              '.'
            ].join('\r\n');

            await sendCommand(rawMessage);
            results.push({ to: mail.to, success: true });
          } catch (mailErr: any) {
            console.error(`[SMTP MAIL ERROR] Failed to send to ${mail.to}:`, mailErr.message);
            results.push({ to: mail.to, success: false, error: mailErr.message });
            try {
              await sendCommand('RSET');
            } catch (e) {}
          }
        }

        try {
          await sendCommand('QUIT');
        } catch (e) {}
        socket.end();

        const allSucceeded = results.length > 0 && results.every(r => r.success);
        finish(allSucceeded, allSucceeded ? 'All emails delivered successfully.' : 'Some emails encountered errors.');
      } catch (err: any) {
        console.error('[SMTP SESSION ERROR]', err);
        socket.destroy();
        finish(false, err.message);
      }
    })();
  });
}

export async function sendEmail(payload: EmailPayload) {
  const result = await sendBookingEmails([payload]);
  return {
    success: result.success,
    message: result.message
  };
}
